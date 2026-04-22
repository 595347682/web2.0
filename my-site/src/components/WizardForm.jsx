'use client';

import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function WizardForm({ config, onSubmit }) {
    const { lang } = useLanguage();

    const getText = (text) => {
        if (!text) return '';
        if (typeof text === 'string') return text;
        if (typeof text === 'object') {
            if (lang === 'en') return text.en || text.zh || text.ja || '';
            if (lang === 'ja') return text.ja || text.en || text.zh || '';
            return text.zh || text.en || text.ja || '';
        }
        return String(text);
    };

    const steps = config?.steps || [];

    const initialAnswers = useMemo(() => {
        const obj = {};
        steps.forEach((step) => {
            if (step.type === 'fields') {
                obj[step.key] = {};
                (step.fields || []).forEach((field) => {
                    if (field.type === 'file') {
                        obj[step.key][field.key] = null;
                    } else if (field.type === 'select' && field.multiple) {
                        obj[step.key][field.key] = [];
                    } else {
                        obj[step.key][field.key] = '';
                    }
                });
            } else if (step.type === 'multi') {
                obj[step.key] = [];
                if (step.allowOther) obj[`${step.key}_other`] = '';
            } else if (step.type === 'file') {
                obj[step.key] = null;
            } else {
                obj[step.key] = '';
                if (step.allowOther) obj[`${step.key}_other`] = '';
            }
        });
        return obj;
    }, [steps]);

    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState(initialAnswers);
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        setAnswers(initialAnswers);
        setCurrentStep(0);
        setSubmitted(false);
        setError('');
    }, [initialAnswers]);

    const totalSteps = steps.length;
    const step = steps[currentStep];
    const isLastStep = currentStep === totalSteps - 1;

    const setValue = (key, value) => {
        setAnswers((prev) => ({
            ...prev,
            [key]: value
        }));
    };

    const setNestedValue = (stepKey, fieldKey, value) => {
        setAnswers((prev) => ({
            ...prev,
            [stepKey]: {
                ...(prev[stepKey] || {}),
                [fieldKey]: value
            }
        }));
    };

    const toggleMulti = (stepKey, value) => {
        setAnswers((prev) => {
            const current = prev[stepKey] || [];
            const next = current.includes(value)
                ? current.filter((item) => item !== value)
                : [...current, value];

            return {
                ...prev,
                [stepKey]: next
            };
        });
    };

    const canGoNext = () => {
        if (!step) return false;

        const value = answers[step.key];

        if (step.type === 'single') {
            if (!value) return false;
            if (step.allowOther && value === 'other') {
                return String(answers[`${step.key}_other`] || '').trim() !== '';
            }
            return true;
        }

        if (step.type === 'multi') {
            if (!Array.isArray(value) || value.length === 0) return false;
            if (step.allowOther && value.includes('other')) {
                return String(answers[`${step.key}_other`] || '').trim() !== '';
            }
            return true;
        }

        if (step.type === 'fields') {
            return (step.fields || []).every((field) => {
                const fieldValue = value?.[field.key];
                if (field.type === 'file') return !!fieldValue;
                if (field.type === 'select' && field.multiple) {
                    return Array.isArray(fieldValue) && fieldValue.length > 0;
                }
                return String(fieldValue || '').trim() !== '';
            });
        }

        if (step.type === 'textarea') {
            return String(value || '').trim() !== '';
        }

        if (step.type === 'file') {
            return !!value;
        }

        return true;
    };

    const goNext = () => {
        if (!canGoNext()) return;
        if (!isLastStep) setCurrentStep((prev) => prev + 1);
    };

    const goPrev = () => {
        if (currentStep > 0) setCurrentStep((prev) => prev - 1);
    };

    const buildPayload = () => ({
        formType: config?.formType || config?.key || 'unknown',
        page: config?.page || '',
        title: getText(config?.title),
        subtitle: getText(config?.subtitle),
        lang,
        createdAt: new Date().toISOString(),
        answers
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!canGoNext()) return;

        try {
            setSubmitting(true);
            setError('');

            const payload = buildPayload();

            const res = await fetch('/api/leads', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                throw new Error('提交失败');
            }

            setSubmitted(true);
            onSubmit?.(payload);
        } catch (err) {
            setError(err?.message || '提交失败');
        } finally {
            setSubmitting(false);
        }
    };

    const renderOtherInput = () => {
        if (!step?.allowOther) return null;

        const selectedValue = answers[step.key];
        const otherSelected =
            step.type === 'multi'
                ? (selectedValue || []).includes('other')
                : selectedValue === 'other';

        if (!otherSelected) return null;

        return (
            <div className="wizard-other-box">
                <label className="wizard-label">
                    {getText(step.otherLabel) || '请简述'}
                </label>
                <input
                    className="wizard-input"
                    type="text"
                    value={answers[`${step.key}_other`] || ''}
                    placeholder={getText(step.otherPlaceholder) || ''}
                    onChange={(e) => setValue(`${step.key}_other`, e.target.value)}
                />
            </div>
        );
    };

    const renderStepContent = () => {
        if (!step) return null;

        if (step.type === 'single' || step.type === 'multi') {
            return (
                <>
                    <div className="wizard-options">
                        {(step.options || []).map((option) => {
                            const selected =
                                step.type === 'multi'
                                    ? (answers[step.key] || []).includes(option.value)
                                    : answers[step.key] === option.value;

                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    className={`wizard-option ${selected ? 'is-selected' : ''}`}
                                    onClick={() => {
                                        if (step.type === 'multi') {
                                            toggleMulti(step.key, option.value);
                                        } else {
                                            setValue(step.key, option.value);
                                        }
                                    }}
                                >
                                    {option.icon && <span className="wizard-option-icon">{option.icon}</span>}
                                    <span className="wizard-option-label">{getText(option.label)}</span>
                                </button>
                            );
                        })}
                    </div>
                    {renderOtherInput()}
                </>
            );
        }

        if (step.type === 'fields') {
            return (
                <div className="wizard-fields">
                    {(step.fields || []).map((field) => {
                        const fieldValue = answers[step.key]?.[field.key] ?? '';

                        return (
                            <div key={field.key} className="wizard-field">
                                <label className="wizard-label">{getText(field.label)}</label>

                                {field.type === 'textarea' ? (
                                    <textarea
                                        className="wizard-input wizard-textarea"
                                        value={fieldValue}
                                        placeholder={getText(field.placeholder)}
                                        onChange={(e) => setNestedValue(step.key, field.key, e.target.value)}
                                    />
                                ) : field.type === 'select' ? (
                                    <select
                                        className="wizard-input"
                                        value={fieldValue}
                                        onChange={(e) => setNestedValue(step.key, field.key, e.target.value)}
                                    >
                                        <option value="">
                                            {getText(field.placeholder) || '请选择'}
                                        </option>
                                        {(field.options || []).map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {getText(opt.label)}
                                            </option>
                                        ))}
                                    </select>
                                ) : field.type === 'file' ? (
                                    <div className="wizard-file-wrap">
                                        <input
                                            className="wizard-input wizard-file"
                                            type="file"
                                            onChange={(e) =>
                                                setNestedValue(step.key, field.key, e.target.files?.[0] || null)
                                            }
                                        />
                                        {fieldValue?.name && (
                                            <div className="wizard-file-name">
                                                {lang === 'en'
                                                    ? 'Selected:'
                                                    : lang === 'ja'
                                                        ? '選択済み：'
                                                        : '已选择：'}
                                                {fieldValue.name}
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <input
                                        className="wizard-input"
                                        type={field.type || 'text'}
                                        value={fieldValue}
                                        placeholder={getText(field.placeholder)}
                                        onChange={(e) => setNestedValue(step.key, field.key, e.target.value)}
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>
            );
        }

        if (step.type === 'textarea') {
            return (
                <div className="wizard-field">
                    <label className="wizard-label">{getText(step.label)}</label>
                    <textarea
                        className="wizard-input wizard-textarea"
                        value={answers[step.key] || ''}
                        placeholder={getText(step.placeholder)}
                        onChange={(e) => setValue(step.key, e.target.value)}
                    />
                </div>
            );
        }

        if (step.type === 'file') {
            return (
                <div className="wizard-field">
                    <label className="wizard-label">{getText(step.label)}</label>
                    <input
                        className="wizard-input wizard-file"
                        type="file"
                        onChange={(e) => setValue(step.key, e.target.files?.[0] || null)}
                    />
                    {answers[step.key]?.name && (
                        <div className="wizard-file-name">
                            {lang === 'en' ? 'Selected:' : lang === 'ja' ? '選択済み：' : '已选择：'}
                            {answers[step.key].name}
                        </div>
                    )}
                </div>
            );
        }

        return null;
    };

    if (!step) return null;

    if (submitted) {
        return (
            <div className="wizard-success">
                <h3>{lang === 'en' ? 'Submitted successfully' : lang === 'ja' ? '送信完了' : '提交成功'}</h3>
                <p>{lang === 'en' ? 'We will contact you soon.' : lang === 'ja' ? '追ってご連絡いたします。' : '我们会尽快与您联系。'}</p>
            </div>
        );
    }

    return (
        <form className="wizard-form" onSubmit={handleSubmit}>
            <div className="wizard-header">
                <div className="wizard-step-count">
                    {currentStep + 1} / {totalSteps}
                </div>
                <h2 className="wizard-title">{getText(step.title)}</h2>
                {step.question && <p className="wizard-question">{getText(step.question)}</p>}
            </div>

            <div className="wizard-body">{renderStepContent()}</div>

            {error && <div className="wizard-error">{error}</div>}

            <div className="wizard-actions">
                <button type="button" className="wizard-btn wizard-btn-secondary" onClick={goPrev} disabled={currentStep === 0}>
                    {lang === 'en' ? 'Back' : lang === 'ja' ? '戻る' : '上一步'}
                </button>

                {!isLastStep ? (
                    <button type="button" className="wizard-btn wizard-btn-primary" onClick={goNext} disabled={!canGoNext()}>
                        {lang === 'en' ? 'Next' : lang === 'ja' ? '次へ' : '下一步'}
                    </button>
                ) : (
                    <button type="submit" className="wizard-btn wizard-btn-primary" disabled={!canGoNext() || submitting}>
                        {submitting
                            ? lang === 'en'
                                ? 'Submitting...'
                                : lang === 'ja'
                                    ? '送信中...'
                                    : '提交中...'
                            : lang === 'en'
                                ? 'Submit'
                                : lang === 'ja'
                                    ? '送信'
                                    : '提交'}
                    </button>
                )}
            </div>
        </form>
    );
}
