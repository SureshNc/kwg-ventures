import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./style.css";

const ContactForm = () => {
    const form = useRef();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        inquiryType: "",
        geography: "",
        sector: "",
        message: "",
    });

    const [errors, setErrors] = useState({});
    const [formSubmitting, setFormSubmitting] = useState(false);
    const [formSuccess, setFormSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));

        setFormSuccess(false);
    };

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Please enter your name";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Please enter your email";
        } else if (!validateEmail(formData.email)) {
            newErrors.email = "Please enter a valid email";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Please enter your message";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setFormSubmitting(true);

        emailjs
            .sendForm(
                "service_ywajhim",
                "template_4n2rnph",
                form.current,
                "ksSoioYuZzx8U2xh_"
            )
            .then(() => {
                setFormSuccess(true);

                setFormData({
                    name: "",
                    email: "",
                    company: "",
                    inquiryType: "",
                    geography: "",
                    sector: "",
                    message: "",
                });
            })
            .catch((error) => {
                console.error("EmailJS Error:", error);
            })
            .finally(() => {
                setFormSubmitting(false);
            });
    };

    return (
        <div className="kwg-contact-form">

            {formSuccess && (
                <div className="alert alert-success">
                    Thank you. Your enquiry has been submitted successfully.
                </div>
            )}

            <form ref={form} onSubmit={handleSubmit}>

                {/* Name / Email */}
                <div className="row">

                    <div className="col-md-6">
                        <div className="form-group">
                            <label htmlFor="name" className="form-label">
                                Name <span>*</span>
                            </label>

                            <input
                                id="name"
                                type="text"
                                name="name"
                                className={`form-control ${
                                    errors.name ? "is-invalid" : ""
                                }`}
                                placeholder="Full name"
                                value={formData.name}
                                onChange={handleChange}
                            />

                            {errors.name && (
                                <div className="invalid-feedback">
                                    {errors.name}
                                </div>
                            )}
                        </div>
                    </div>


                    <div className="col-md-6">
                        <div className="form-group">
                            <label htmlFor="email" className="form-label">
                                Email <span>*</span>
                            </label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                className={`form-control ${
                                    errors.email ? "is-invalid" : ""
                                }`}
                                placeholder="you@company.com"
                                value={formData.email}
                                onChange={handleChange}
                            />

                            {errors.email && (
                                <div className="invalid-feedback">
                                    {errors.email}
                                </div>
                            )}
                        </div>
                    </div>

                </div>


                {/* Company / Inquiry */}
                <div className="row">

                    <div className="col-md-6">
                        <div className="form-group">
                            <label htmlFor="company" className="form-label">
                                Company
                            </label>

                            <input
                                id="company"
                                type="text"
                                name="company"
                                className="form-control"
                                placeholder="Organisation"
                                value={formData.company}
                                onChange={handleChange}
                            />
                        </div>
                    </div>


                    <div className="col-md-6">
                        <div className="form-group">
                            <label htmlFor="inquiryType" className="form-label">
                                Inquiry Type
                            </label>

                            <select
                                id="inquiryType"
                                name="inquiryType"
                                className="form-control"
                                value={formData.inquiryType}
                                onChange={handleChange}
                            >
                                <option value="">Select inquiry</option>
                                <option value="Government Relations">
                                    Government Relations
                                </option>
                                <option value="Legal & Immigration">
                                    Legal & Immigration
                                </option>
                                <option value="Strategy & Investment">
                                    Strategy & Investment
                                </option>
                                <option value="Business Development">
                                    Business Development
                                </option>
                                <option value="Other">
                                    Other
                                </option>
                            </select>
                        </div>
                    </div>

                </div>


                {/* Geography / Sector */}
                <div className="row">

                    <div className="col-md-6">
                        <div className="form-group">
                            <label htmlFor="geography" className="form-label">
                                Geography of Interest
                            </label>

                            <select
                                id="geography"
                                name="geography"
                                className="form-control"
                                value={formData.geography}
                                onChange={handleChange}
                            >
                                <option value="">Select corridor</option>
                                <option value="Canada">Canada</option>
                                <option value="GCC">GCC</option>
                                <option value="India">India</option>
                                <option value="China">China</option>
                                <option value="Portugal">Portugal</option>
                                <option value="Jordan">Jordan</option>
                            </select>
                        </div>
                    </div>


                    <div className="col-md-6">
                        <div className="form-group">
                            <label htmlFor="sector" className="form-label">
                                Sector
                            </label>

                            <select
                                id="sector"
                                name="sector"
                                className="form-control"
                                value={formData.sector}
                                onChange={handleChange}
                            >
                                <option value="">Select sector</option>
                                <option value="Oil & Gas">Oil & Gas</option>
                                <option value="Power">Power</option>
                                <option value="Energy">Energy</option>
                                <option value="Mining">Mining</option>
                                <option value="Manufacturing">Manufacturing</option>
                                <option value="Healthcare">Healthcare</option>
                                <option value="Robotics">Robotics</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>

                </div>


                {/* Message */}
                <div className="form-group mb-2">

                    <label htmlFor="message" className="form-label">
                        Message <span>*</span>
                    </label>

                    <textarea
                        id="message"
                        name="message"
                        className={`form-control ${
                            errors.message ? "is-invalid" : ""
                        }`}
                        rows="6"
                        placeholder="Tell us about the outcome you are pursuing..."
                        value={formData.message}
                        onChange={handleChange}
                    />

                    {errors.message && (
                        <div className="invalid-feedback">
                            {errors.message}
                        </div>
                    )}

                </div>


                {/* Submit */}
                <div>

                    <p className="kwg-contact-txt">
                        By submitting this form, you consent to KWG Ventures
                        storing your details to respond to your enquiry.
                    </p>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={formSubmitting}
                    >
                        {formSubmitting ? 'Sending...' : 'Send enquiry '}
                        <span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M0 288l37 15.9 155 66.4s0 0 0 0l0 45.7 0 72 64 24 55.7-90.4-29.7-12.7-39.4 64-18.6-7 0-49.8 0-32s0 0 0 0l193.5 82.9L448 480l4.4-32.9L506.7 39.7 512 0 477.1 19.6 35.1 268.2 0 288zm239.4 67.8L468 87.7 421.9 434 239.4 355.8zM430.2 82.7L208.6 342.6 72.2 284.1l358-201.4z"/></svg></span>
                    </button>

                </div>

            </form>
        </div>
    );
};

export default ContactForm;