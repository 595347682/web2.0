// components/Layout.jsx
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
    return (
        <div className="layout-wrapper">
            <Header />
            {/* 添加类名，配合 CSS 确保页面主体始终撑开，避免 Footer 悬空 */}
            <main className="layout-main">
                {children}
            </main>
            <Footer />
        </div>
    );
}