import { useState, type FormEvent } from 'react';
import './Contact.css';

// Icons
const SendIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
);

const CheckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const MailIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
    </svg>
);

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [status, setStatus] = useState<FormStatus>('idle');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            // Web3Forms - Free form submission service
            // Get your access key at: https://web3forms.com
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    access_key: '984afc75-0d10-4987-9538-3e492611e227', // Replace with your key from web3forms.com
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    subject: `Portfolio Contact: ${formData.name}`,
                }),
            });

            const result = await response.json();

            if (result.success) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                // Reset status after 5 seconds
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <section id="contact" className="contact section">
            <div className="container">
                <h2 className="section-title">
                    Get In <span className="text-gradient">Touch</span>
                </h2>

                <div className="contact__content">
                    {/* Left - Info */}
                    <div className="contact__info">
                        <div className="contact__icon-wrapper">
                            <MailIcon />
                        </div>
                        <h3>Let's work together!</h3>
                        <p>
                            I'm currently open to new opportunities and collaborations.
                            Whether you have a project in mind, want to discuss tech,
                            or just want to say hi – my inbox is always open!
                        </p>
                        <p className="contact__response-time">
                            <span className="contact__dot" />
                            Usually responds within 24 hours
                        </p>
                    </div>

                    {/* Right - Form */}
                    <form className="contact__form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name" className="form-label">
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="form-input"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                disabled={status === 'submitting'}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email" className="form-label">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="form-input"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                disabled={status === 'submitting'}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message" className="form-label">
                                Your Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                className="form-textarea"
                                placeholder="Hi Vibhor, I'd like to discuss..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                                disabled={status === 'submitting'}
                            />
                        </div>

                        <button
                            type="submit"
                            className={`btn btn-primary contact__submit ${status === 'submitting' ? 'contact__submit--loading' : ''
                                } ${status === 'success' ? 'contact__submit--success' : ''}`}
                            disabled={status === 'submitting' || status === 'success'}
                        >
                            {status === 'submitting' && (
                                <>
                                    <span className="contact__spinner" />
                                    Sending...
                                </>
                            )}
                            {status === 'success' && (
                                <>
                                    <CheckIcon />
                                    Message Sent!
                                </>
                            )}
                            {(status === 'idle' || status === 'error') && (
                                <>
                                    <SendIcon />
                                    Send Message
                                </>
                            )}
                        </button>

                        {status === 'error' && (
                            <p className="contact__error">
                                Oops! Something went wrong. Please try again or email me directly.
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}
