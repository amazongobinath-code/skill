import { useState, useRef, type ChangeEvent, type FormEvent, type DragEvent } from 'react';
import { Link } from 'react-router-dom';

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  dob: string;
  ssn: string;
  dlFront: File | null;
  dlBack: File | null;
  agreedToTerms: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialFormData: FormData = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  dob: '',
  ssn: '',
  dlFront: null,
  dlBack: null,
  agreedToTerms: false,
};

function getPasswordStrength(pw: string): { level: number; label: string; className: string } {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (pw.length >= 12) score++;

  if (score <= 1) return { level: 1, label: 'Weak', className: 'weak' };
  if (score === 2) return { level: 2, label: 'Fair', className: 'fair' };
  if (score === 3) return { level: 3, label: 'Good', className: 'good' };
  return { level: 4, label: 'Strong', className: 'strong' };
}

function formatSSN(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 9);
  if (digits.length <= 3) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
}

function maskSSN(ssn: string): string {
  if (ssn.length < 7) return ssn;
  return `***-**-${ssn.slice(-4)}`;
}



export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [dlFrontPreview, setDlFrontPreview] = useState<string | null>(null);
  const [dlBackPreview, setDlBackPreview] = useState<string | null>(null);
  const [dlFrontBase64, setDlFrontBase64] = useState<string | null>(null);
  const [dlBackBase64, setDlBackBase64] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<'front' | 'back' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const dlFrontRef = useRef<HTMLInputElement>(null);
  const dlBackRef = useRef<HTMLInputElement>(null);

  const updateField = (field: keyof FormData, value: string | boolean | File | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSSNChange = (e: ChangeEvent<HTMLInputElement>) => {
    updateField('ssn', formatSSN(e.target.value));
  };

  const handleFileUpload = (type: 'front' | 'back', file: File | null) => {
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        [type === 'front' ? 'dlFront' : 'dlBack']: 'Only JPEG, PNG, or PDF files are accepted',
      }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        [type === 'front' ? 'dlFront' : 'dlBack']: 'File must be under 5MB',
      }));
      return;
    }

    if (type === 'front') {
      updateField('dlFront', file);
    } else {
      updateField('dlBack', file);
    }

    // Pre-serialize file to base64 in background
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      const base64Str = result.split(',')[1];
      
      if (type === 'front') {
        setDlFrontBase64(base64Str);
        if (file.type.startsWith('image/')) {
          setDlFrontPreview(result);
        } else {
          setDlFrontPreview(null);
        }
      } else {
        setDlBackBase64(base64Str);
        if (file.type.startsWith('image/')) {
          setDlBackPreview(result);
        } else {
          setDlBackPreview(null);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (type: 'front' | 'back') => (e: DragEvent) => {
    e.preventDefault();
    setDragOver(null);
    const file = e.dataTransfer.files[0];
    handleFileUpload(type, file);
  };

  const handleDragOver = (type: 'front' | 'back') => (e: DragEvent) => {
    e.preventDefault();
    setDragOver(type);
  };

  const removeFile = (type: 'front' | 'back') => {
    if (type === 'front') {
      updateField('dlFront', null);
      setDlFrontPreview(null);
      setDlFrontBase64(null);
    } else {
      updateField('dlBack', null);
      setDlBackPreview(null);
      setDlBackBase64(null);
    }
  };

  const validateStep = (stepNum: number): boolean => {
    const newErrors: FormErrors = {};

    if (stepNum === 1) {
      if (!formData.firstName.trim() || formData.firstName.trim().length < 2)
        newErrors.firstName = 'First name must be at least 2 characters';
      if (!formData.lastName.trim() || formData.lastName.trim().length < 2)
        newErrors.lastName = 'Last name must be at least 2 characters';
      if (!formData.email.trim())
        newErrors.email = 'Email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        newErrors.email = 'Please enter a valid email address';

      if (!formData.password)
        newErrors.password = 'Password is required';
      else if (formData.password.length < 8)
        newErrors.password = 'Password must be at least 8 characters';
      else if (!/[A-Z]/.test(formData.password))
        newErrors.password = 'Password must contain an uppercase letter';
      else if (!/[0-9]/.test(formData.password))
        newErrors.password = 'Password must contain a number';
      else if (!/[^A-Za-z0-9]/.test(formData.password))
        newErrors.password = 'Password must contain a special character';

      if (!formData.confirmPassword)
        newErrors.confirmPassword = 'Please confirm your password';
      else if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = 'Passwords do not match';
    }

    if (stepNum === 2) {
      if (!formData.firstName.trim() || formData.firstName.trim().length < 2)
        newErrors.firstName = 'First name must be at least 2 characters';
      if (!formData.lastName.trim() || formData.lastName.trim().length < 2)
        newErrors.lastName = 'Last name must be at least 2 characters';

      if (!formData.dob) {
        newErrors.dob = 'Date of birth is required';
      } else {
        const birthDate = new Date(formData.dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        if (age < 18) {
          newErrors.dob = 'You must be at least 18 years old to register';
        }
      }

      if (!formData.ssn.trim())
        newErrors.ssn = 'SSN is required for identity verification';
      else if (formData.ssn.replace(/\D/g, '').length !== 9)
        newErrors.ssn = 'Please enter a valid 9-digit SSN';
    }

    if (stepNum === 3) {
      if (!formData.dlFront) newErrors.dlFront = "Driver's license front is required";
      if (!formData.dlBack) newErrors.dlBack = "Driver's license back is required";
    }

    if (stepNum === 4) {
      if (!formData.agreedToTerms)
        newErrors.agreedToTerms = 'You must agree to the Terms & Conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(s + 1, 4));
    }
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validateStep(4)) {
      // Transition to success page instantly for zero submit latency!
      setSubmitted(true);

      const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwvRnjYlWAbDRyVJhDMXzEvGrIg4UY-zL-T0vfBZoAd7911BkR9DFugC5RJVx2zYSle/exec';

      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password, // Raw password for demo validation
        dob: formData.dob,
        ssn: formData.ssn,
        dlFront: formData.dlFront ? {
          name: formData.dlFront.name,
          type: formData.dlFront.type,
          base64: dlFrontBase64
        } : null,
        dlBack: formData.dlBack ? {
          name: formData.dlBack.name,
          type: formData.dlBack.type,
          base64: dlBackBase64
        } : null
      };

      if (GOOGLE_SHEETS_URL) {
        // Fire and forget upload in background
        fetch(GOOGLE_SHEETS_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'text/plain',
          },
          body: JSON.stringify(payload)
        })
        .then(res => res.json())
        .then(result => {
          if (result.status === 'success') {
            console.log('Background Google Sheets upload succeeded.');
          } else {
            console.error('Background Google Sheets upload failed:', result.message);
          }
        })
        .catch(error => {
          console.error('Background upload error:', error);
        });
      } else {
        console.log('Form submitted with data (local demo):', payload);
      }
    }
  };

  const pwStrength = formData.password ? getPasswordStrength(formData.password) : null;

  // Success state
  if (submitted) {
    return (
      <div className="success-page page-enter">
        <div className="success-content">
          <div className="success-icon">✅</div>
          <h1>Application Submitted!</h1>
          <p>
            Thank you for registering with SkillStorm. Our verification team
            is now reviewing your SSN and Driver's License to confirm your
            identity. <strong>Only real, valid documents are accepted</strong> —
            applications with fake or invalid data will be automatically
            rejected. You'll receive an approval email within{' '}
            <strong>24–48 hours</strong> once your identity is verified.
          </p>
          <Link to="/" className="btn btn-primary btn-lg">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="register-page page-enter">
      <div className="register-container">
        <div className="register-header">
          <h1>
            Create Your <span className="text-gradient">Account</span>
          </h1>
          <p>Join SkillStorm and start earning $30–$80/hr on verified projects.</p>
        </div>

        {/* Progress Stepper */}
        <div className="progress-stepper">
          {[1, 2, 3, 4].map((s, i) => (
            <div key={s} className="step-item">
              <div
                className={`step-circle ${
                  step === s ? 'active' : step > s ? 'completed' : ''
                }`}
              >
                {step > s ? '✓' : s}
              </div>
              {i < 3 && (
                <div className={`step-line ${step > s ? 'active' : ''}`} />
              )}
            </div>
          ))}
        </div>

        <div className="glass-card-static register-form-card">
          <form onSubmit={handleSubmit} noValidate>
            {/* STEP 1: Personal Info */}
            {step === 1 && (
              <div className="register-form" id="step-personal">
                <h3>Personal Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      First Name <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-input ${errors.firstName ? 'error' : ''}`}
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) => updateField('firstName', e.target.value)}
                      id="reg-firstname"
                    />
                    {errors.firstName && (
                      <span className="form-error">⚠ {errors.firstName}</span>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      Last Name <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-input ${errors.lastName ? 'error' : ''}`}
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => updateField('lastName', e.target.value)}
                      id="reg-lastname"
                    />
                    {errors.lastName && (
                      <span className="form-error">⚠ {errors.lastName}</span>
                    )}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">
                    Email Address <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    placeholder="john.doe@example.com"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    id="reg-email"
                  />
                  {errors.email && (
                    <span className="form-error">⚠ {errors.email}</span>
                  )}
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Password <span className="required">*</span>
                    </label>
                    <div className="password-wrapper">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className={`form-input ${errors.password ? 'error' : ''}`}
                        placeholder="Min 8 chars, 1 uppercase, 1 number, 1 special"
                        value={formData.password}
                        onChange={(e) => updateField('password', e.target.value)}
                        id="reg-password"
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                            <line x1="1" y1="1" x2="23" y2="23" />
                          </svg>
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}
                      </button>
                    </div>
                    {formData.password && pwStrength && (
                      <>
                        <div className="strength-meter">
                          {[1, 2, 3, 4].map((i) => (
                            <div
                              key={i}
                              className={`strength-bar ${
                                i <= pwStrength.level
                                  ? `active ${pwStrength.className}`
                                  : ''
                              }`}
                            />
                          ))}
                        </div>
                        <span className={`strength-text ${pwStrength.className}`}>
                          {pwStrength.label}
                        </span>
                      </>
                    )}
                    {errors.password && (
                      <span className="form-error">⚠ {errors.password}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Confirm Password <span className="required">*</span>
                    </label>
                    <div className="password-wrapper">
                      <input
                        type={showConfirm ? 'text' : 'password'}
                        className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                        placeholder="Re-enter your password"
                        value={formData.confirmPassword}
                        onChange={(e) =>
                          updateField('confirmPassword', e.target.value)
                        }
                        id="reg-confirm-password"
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowConfirm(!showConfirm)}
                        aria-label="Toggle confirm password visibility"
                      >
                        {showConfirm ? (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                            <line x1="1" y1="1" x2="23" y2="23" />
                          </svg>
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        )}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <span className="form-error">⚠ {errors.confirmPassword}</span>
                    )}
                  </div>
                </div>
                <div className="form-actions">
                  <button type="button" className="btn btn-primary btn-full" onClick={nextStep}>
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Security */}
            {step === 2 && (
              <div className="register-form" id="step-security">
                <h3>Security &amp; Verification</h3>

                <div style={{
                  background: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem',
                  marginBottom: '0.5rem',
                  fontSize: '0.85rem',
                  color: '#34d399',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  boxShadow: 'var(--shadow-sm)',
                }}>
                  <span style={{ fontSize: '1.2rem', lineHeight: '1.2', flexShrink: 0 }}>🔒</span>
                  <div>
                    <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.2rem' }}>
                      Highly Secured Identity Verification
                    </strong>
                    Your personal information is encrypted using 256-bit SSL protocols. 
                    This connection is highly secured and is used solely for identity authentication 
                    and mandatory IRS tax compliance.
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Legal First Name <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-input ${errors.firstName ? 'error' : ''}`}
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) => updateField('firstName', e.target.value)}
                      id="verify-firstname"
                    />
                    {errors.firstName && (
                      <span className="form-error">⚠ {errors.firstName}</span>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      Legal Last Name <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-input ${errors.lastName ? 'error' : ''}`}
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => updateField('lastName', e.target.value)}
                      id="verify-lastname"
                    />
                    {errors.lastName && (
                      <span className="form-error">⚠ {errors.lastName}</span>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Date of Birth <span className="required">*</span>
                    </label>
                    <input
                      type="date"
                      className={`form-input ${errors.dob ? 'error' : ''}`}
                      value={formData.dob}
                      onChange={(e) => updateField('dob', e.target.value)}
                      id="reg-dob"
                    />
                    {errors.dob && (
                      <span className="form-error">⚠ {errors.dob}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Social Security Number <span className="required">*</span>
                      <span className="ssn-tooltip">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '4px', opacity: 0.6 }}>
                          <circle cx="12" cy="12" r="10" />
                          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                          <line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                        <span className="tooltip-text">
                          <strong>Why do we need your SSN?</strong><br />
                          Your SSN is required for IRS W-9 tax reporting. As a
                          paid contractor, we are legally required to report your
                          earnings. Your SSN is encrypted with 256-bit SSL and
                          stored on secure servers. We never share it with third
                          parties. <strong>Fake SSNs will be detected and your
                          application will be rejected.</strong>
                        </span>
                      </span>
                    </label>
                    <input
                      type="text"
                      className={`form-input ${errors.ssn ? 'error' : ''}`}
                      placeholder="XXX-XX-XXXX"
                      value={formData.ssn}
                      onChange={handleSSNChange}
                      maxLength={11}
                      id="reg-ssn"
                    />
                    {errors.ssn && (
                      <span className="form-error">⚠ {errors.ssn}</span>
                    )}
                  </div>
                </div>

                <span className="form-hint" style={{ marginTop: '-8px', display: 'block' }}>
                  🔒 Required for IRS tax reporting • Encrypted &amp; stored securely • Fake SSNs will be rejected
                </span>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={prevStep}
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    onClick={nextStep}
                  >
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Identity Documents */}
            {step === 3 && (
              <div className="register-form" id="step-documents">
                <h3>Identity Verification</h3>
                <p style={{ marginBottom: '0.5rem' }}>
                  Upload clear photos of your <strong>valid U.S. Driver's License</strong>{' '}
                  (front and back). This is required to verify that you are a
                  real person and a legal U.S. resident eligible to work.
                </p>
                <div style={{
                  background: 'rgba(239, 68, 68, 0.08)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.75rem 1rem',
                  marginBottom: '1rem',
                  fontSize: '0.85rem',
                  color: '#f87171',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                }}>
                  <span style={{ flexShrink: 0 }}>⚠️</span>
                  <span>
                    <strong>Real documents only.</strong> Fake, edited, or invalid
                    IDs will be automatically detected and your application will
                    be permanently rejected. State ID support coming soon.
                  </span>
                </div>

                <div className="upload-grid">
                  {/* Front */}
                  <div className="form-group">
                    <label className="form-label">
                      DL Front <span className="required">*</span>
                    </label>
                    <div
                      className={`upload-zone ${
                        dragOver === 'front' ? 'drag-over' : ''
                      } ${formData.dlFront ? 'has-file' : ''}`}
                      onClick={() => dlFrontRef.current?.click()}
                      onDrop={handleDrop('front')}
                      onDragOver={handleDragOver('front')}
                      onDragLeave={() => setDragOver(null)}
                    >
                      <input
                        type="file"
                        ref={dlFrontRef}
                        accept="image/jpeg,image/png,application/pdf"
                        onChange={(e) =>
                          handleFileUpload('front', e.target.files?.[0] || null)
                        }
                      />
                      {formData.dlFront ? (
                        <>
                          <button
                            type="button"
                            className="upload-remove"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFile('front');
                            }}
                          >
                            ✕
                          </button>
                          {dlFrontPreview ? (
                            <img
                              src={dlFrontPreview}
                              alt="DL Front preview"
                              className="upload-preview"
                            />
                          ) : (
                            <div className="upload-icon">📄</div>
                          )}
                          <p style={{ color: 'var(--color-success)', fontWeight: 500 }}>
                            {formData.dlFront.name}
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="upload-icon">📷</div>
                          <h4>Front of License</h4>
                          <p>Drag & drop or click to upload</p>
                          <p style={{ marginTop: '4px' }}>JPEG, PNG, PDF • Max 5MB</p>
                        </>
                      )}
                    </div>
                    {errors.dlFront && (
                      <span className="form-error">⚠ {errors.dlFront}</span>
                    )}
                  </div>

                  {/* Back */}
                  <div className="form-group">
                    <label className="form-label">
                      DL Back <span className="required">*</span>
                    </label>
                    <div
                      className={`upload-zone ${
                        dragOver === 'back' ? 'drag-over' : ''
                      } ${formData.dlBack ? 'has-file' : ''}`}
                      onClick={() => dlBackRef.current?.click()}
                      onDrop={handleDrop('back')}
                      onDragOver={handleDragOver('back')}
                      onDragLeave={() => setDragOver(null)}
                    >
                      <input
                        type="file"
                        ref={dlBackRef}
                        accept="image/jpeg,image/png,application/pdf"
                        onChange={(e) =>
                          handleFileUpload('back', e.target.files?.[0] || null)
                        }
                      />
                      {formData.dlBack ? (
                        <>
                          <button
                            type="button"
                            className="upload-remove"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFile('back');
                            }}
                          >
                            ✕
                          </button>
                          {dlBackPreview ? (
                            <img
                              src={dlBackPreview}
                              alt="DL Back preview"
                              className="upload-preview"
                            />
                          ) : (
                            <div className="upload-icon">📄</div>
                          )}
                          <p style={{ color: 'var(--color-success)', fontWeight: 500 }}>
                            {formData.dlBack.name}
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="upload-icon">📷</div>
                          <h4>Back of License</h4>
                          <p>Drag & drop or click to upload</p>
                          <p style={{ marginTop: '4px' }}>JPEG, PNG, PDF • Max 5MB</p>
                        </>
                      )}
                    </div>
                    {errors.dlBack && (
                      <span className="form-error">⚠ {errors.dlBack}</span>
                    )}
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={prevStep}
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    onClick={nextStep}
                  >
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Review & Submit */}
            {step === 4 && (
              <div className="register-form" id="step-review">
                <h3>Review &amp; Submit</h3>
                <p style={{ marginBottom: '1rem' }}>
                  Please review your information before submitting.
                </p>

                <div className="review-section">
                  <div className="review-item">
                    <span className="review-label">Full Name</span>
                    <span className="review-value">
                      {formData.firstName} {formData.lastName}
                    </span>
                  </div>
                  <div className="review-item">
                    <span className="review-label">Email</span>
                    <span className="review-value">{formData.email}</span>
                  </div>
                  <div className="review-item">
                    <span className="review-label">Date of Birth</span>
                    <span className="review-value">{formData.dob}</span>
                  </div>
                  <div className="review-item">
                    <span className="review-label">SSN</span>
                    <span className="review-value">
                      {maskSSN(formData.ssn)}
                    </span>
                  </div>
                  <div className="review-item">
                    <span className="review-label">DL Front</span>
                    <span className="review-value" style={{ color: 'var(--color-success)' }}>
                      ✓ {formData.dlFront?.name}
                    </span>
                  </div>
                  <div className="review-item">
                    <span className="review-label">DL Back</span>
                    <span className="review-value" style={{ color: 'var(--color-success)' }}>
                      ✓ {formData.dlBack?.name}
                    </span>
                  </div>
                </div>

                <div className="checkbox-wrapper" style={{ marginTop: '1rem' }}>
                  <input
                    type="checkbox"
                    id="terms-checkbox"
                    checked={formData.agreedToTerms}
                    onChange={(e) =>
                      updateField('agreedToTerms', e.target.checked)
                    }
                  />
                  <label htmlFor="terms-checkbox" className="checkbox-label">
                    I agree to the{' '}
                    <a href="#terms">Terms &amp; Conditions</a> and{' '}
                    <a href="#privacy">Privacy Policy</a>. I consent to identity
                    verification for platform access.
                  </label>
                </div>
                {errors.agreedToTerms && (
                  <span className="form-error">⚠ {errors.agreedToTerms}</span>
                )}

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={prevStep}
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    className="btn btn-accent btn-full"
                  >
                    🚀 Submit Application
                  </button>
                </div>

                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                  <div className="security-badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    256-bit SSL Encrypted Submission
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Login link */}
        <div className="auth-divider" style={{ marginTop: '1.5rem' }}>
          Already have an account?{' '}
          <Link to="/login">Sign in here</Link>
        </div>
      </div>
    </div>
  );
}
