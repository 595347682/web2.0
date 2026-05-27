'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link'; 
import { useLanguage } from '../context/LanguageContext';
import { copy } from '../data/copy'; 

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
    const [isPrivacyAgreed, setIsPrivacyAgreed] = useState(false); 

    useEffect(() => {
        setAnswers(initialAnswers);
        setCurrentStep(0);
        setSubmitted(false);
        setError('');
        setIsPrivacyAgreed(false); 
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
                if (field.required === false) return true;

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
        if (!canGoNext() || submitting || !isPrivacyAgreed) return;

        try {
            setSubmitting(true);
            setError('');

            let currentConfigKey = config?.key || config?.formType;
            if (!currentConfigKey) {
                const titleStr = getText(config?.title) || '';
                if (titleStr.includes('Forum') || titleStr.includes('论坛') || titleStr.includes('フォーラム')) {
                    currentConfigKey = 'delegation';
                } else if (titleStr.includes('Consulting') || titleStr.includes('咨询') || titleStr.includes('コンサルティング')) {
                    currentConfigKey = 'consulting';
                } else if (titleStr.includes('Talent') || titleStr.includes('人才') || titleStr.includes('人材')) {
                    currentConfigKey = 'talent';
                } else {
                    currentConfigKey = 'delegation'; 
                }
            }

            const res = await fetch('/api/lark/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    configKey: currentConfigKey, 
                    answers: answers             
                })
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                throw new Error(errorData.message || '提交失败，请重试');
            }

            setSubmitted(true);
            onSubmit?.();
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

        // 👑 核心修复：引入全局三语匹配引擎，消灭硬编码
        const defaultLabel = lang === 'en' ? 'Please specify' : lang === 'ja' ? '詳細をご記入ください' : '请简述';
        const defaultPlaceholder = lang === 'en' ? 'Enter details' : lang === 'ja' ? '入力してください' : '请输入...';

        return (
            <div className="wizard-other-box" style={{ marginTop: '16px' }}>
                <label className="wizard-label" style={{ fontSize: '14px', color: '#64748b', marginBottom: '8px', display: 'block' }}>
                    {getText(step.otherLabel) || defaultLabel}
                </label>
                <input
                    className="wizard-input"
                    type="text"
                    value={answers[`${step.key}_other`] || ''}
                    placeholder={getText(step.otherPlaceholder) || defaultPlaceholder}
                    onChange={(e) => setValue(`${step.key}_other`, e.target.value)}
                    style={{ padding: '12px', width: '100%', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
            </div>
        );
    };

    const renderPrivacyConsent = () => {
        const currentCopy = copy?.[lang] || copy?.zh || {};
        
        return (
            <div style={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                gap: '12px', 
                marginTop: '32px', 
                padding: '16px',
                backgroundColor: '#f8fafc', 
                borderRadius: '12px',
                border: '1px solid #e2e8f0'
            }}>
                <input 
                    type="checkbox" 
                    id="privacy-consent"
                    checked={isPrivacyAgreed}
                    onChange={(e) => setIsPrivacyAgreed(e.target.checked)}
                    style={{ 
                        marginTop: '4px',
                        width: '16px', 
                        height: '16px',
                        cursor: 'pointer'
                    }} 
                />
                <label htmlFor="privacy-consent" style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', cursor: 'pointer', userSelect: 'none' }}>
                    {currentCopy.privacyConsentPrefix}
                    <Link href="/privacy-policy" target="_blank" style={{ color: '#2563eb', fontWeight: '600', textDecoration: 'underline', margin: '0 4px' }}>
                        {currentCopy.privacyPolicyLink}
                    </Link>
                    {currentCopy.privacyConsentSuffix}
                </label>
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
                        // 👑 核心修复：下拉框占位符三语适配
                        const defaultSelect = lang === 'en' ? 'Please select' : lang === 'ja' ? '選択してください' : '请选择';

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
                                            {getText(field.placeholder) || defaultSelect}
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
                                                {lang === 'en' ? 'Selected:' : lang === 'ja' ? '選択済み：' : '已选择：'}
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

            <div className="wizard-body">
                {renderStepContent()}
                {isLastStep && renderPrivacyConsent()}
            </div>

            {error && <div className="wizard-error">{error}</div>}

            <div className="wizard-actions">
                <button 
                    type="button" 
                    className="wizard-btn wizard-btn-secondary" 
                    onClick={goPrev} 
                    disabled={currentStep === 0}
                    style={{ borderRadius: '10px' }}
                >
                    {lang === 'en' ? 'Back' : lang === 'ja' ? '戻る' : '上一步'}
                </button>

                {!isLastStep ? (
                    <button 
                        type="button" 
                        className="wizard-btn wizard-btn-primary" 
                        onClick={goNext} 
                        disabled={!canGoNext()}
                        style={{ borderRadius: '10px' }}
                    >
                        {lang === 'en' ? 'Next' : lang === 'ja' ? '次へ' : '下一步'}
                    </button>
                ) : (
                    <button 
                        type="submit" 
                        className="wizard-btn wizard-btn-primary" 
                        disabled={!canGoNext() || submitting || !isPrivacyAgreed}
                        style={{ borderRadius: '12px' }}
                    >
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