
import { Link } from 'react-router-dom';
import './Home.css';
import { useHomeAnimations } from '../hooks/useHomeAnimations';

import {
    FaHospital,
    FaUserInjured,
    FaUserMd,
    FaCalendarCheck,
    FaFileMedical,
    FaCreditCard,
    FaChartLine,
    FaShieldAlt,
    FaHeartbeat,
    FaArrowRight,
    FaCheckCircle,
    FaClock,
    FaStethoscope
} from 'react-icons/fa';

function Home() {

    // Initialize Home Page Animations
    useHomeAnimations();

    // HOME FEATURES
    const features = [
        {
            icon: <FaUserInjured />,
            title: 'Patient Management',
            description: 'Register patients and manage profiles, personal details and medical information.'
        },
        {
            icon: <FaUserMd />,
            title: 'Doctor Management',
            description: 'Manage doctor profiles, qualifications, specializations and departments.'
        },
        {
            icon: <FaCalendarCheck />,
            title: 'Appointment Management',
            description: 'Schedule, update and track hospital appointments efficiently.'
        },
        {
            icon: <FaFileMedical />,
            title: 'Medical Records',
            description: 'Maintain patient diagnoses, treatments and medical history.'
        },
        {
            icon: <FaCreditCard />,
            title: 'Billing Management',
            description: 'Organize invoices, payments and outstanding balances.'
        },
        {
            icon: <FaChartLine />,
            title: 'Reports & Analytics',
            description: 'Understand hospital activities through reports and analytics.'
        }
    ];

    // HOME BENEFITS
    const benefits = [
        'Centralized hospital information',
        'Secure staff authentication',
        'Organized appointment workflows',
        'Centralized medical records',
        'Hospital reports and analytics'
    ];

    return (
        <div className="home-page">

            {/* ================= NAVBAR ================= */}

            <nav className="navbar navbar-expand-lg home-navbar sticky-top py-3">
                <div className="container">

                    <Link to="/" className="navbar-brand home-brand">
                        <FaHospital className="me-2" />
                        MedCore HMS
                    </Link>

                    <Link to="/login" className="btn btn-primary home-login-btn">
                        Staff Login <FaArrowRight className="ms-2" />
                    </Link>

                </div>
            </nav>

            {/* ================= HERO SECTION ================= */}

            <section className="home-hero">

                <div className="container">

                    <div className="row align-items-center g-5 py-5">

                        {/* HERO CONTENT */}

                        <div className="col-lg-6">

                            <div className="hero-content">

                                <div className="hero-badge mb-4">
                                    <FaHeartbeat />
                                    SMART HEALTHCARE MANAGEMENT
                                </div>

                                <h1 className="hero-title mb-4">
                                    Transforming
                                    <span> Healthcare</span>
                                    <br />
                                    Management.
                                </h1>

                                <p className="hero-description mb-4">
                                    A smarter way to manage hospital operations.
                                    Bring patients, doctors, appointments,
                                    medical records and billing together
                                    with MedCore HMS.
                                </p>

                                <div className="d-flex flex-wrap gap-3">

                                    <Link to="/login" className="btn hero-primary-btn">
                                        Get Started <FaArrowRight className="ms-2" />
                                    </Link>

                                    <a href="#features" className="btn hero-secondary-btn">
                                        Explore Platform
                                    </a>

                                </div>

                                {/* PLATFORM HIGHLIGHTS */}

                                <div className="d-flex flex-wrap gap-4 mt-5">

                                    <div>
                                        <h5 className="fw-bold text-primary mb-1">
                                            Secure
                                        </h5>
                                        <small className="text-secondary">
                                            Staff Authentication
                                        </small>
                                    </div>

                                    <div>
                                        <h5 className="fw-bold text-primary mb-1">
                                            Smart
                                        </h5>
                                        <small className="text-secondary">
                                            Hospital Workflows
                                        </small>
                                    </div>

                                    <div>
                                        <h5 className="fw-bold text-primary mb-1">
                                            Unified
                                        </h5>
                                        <small className="text-secondary">
                                            Management Platform
                                        </small>
                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* ANIMATED HERO DASHBOARD */}

                        <div className="col-lg-6">

                            <div className="hero-visual">

                                {/* FLOATING CARD ONE */}

                                <div className="floating-card floating-card-one">

                                    <FaCalendarCheck className="text-primary me-2" />

                                    <strong>Appointments</strong>

                                    <div className="small text-secondary mt-1">
                                        Organized scheduling
                                    </div>

                                </div>

                                {/* DASHBOARD CARD */}

                                <div className="hero-dashboard">

                                    <div className="hero-icon-circle mb-4">
                                        <FaHospital />
                                    </div>

                                    <h3 className="fw-bold text-center mb-2">
                                        Welcome to MedCore
                                    </h3>

                                    <p className="text-secondary text-center mb-4">
                                        Your connected hospital platform
                                    </p>

                                    <div className="row g-3">

                                        <div className="col-6">
                                            <div className="hero-mini-card text-center">

                                                <FaUserInjured className="text-primary fs-3 mb-2" />

                                                <h6 className="fw-bold mb-0">
                                                    Patients
                                                </h6>

                                            </div>
                                        </div>

                                        <div className="col-6">
                                            <div className="hero-mini-card text-center">

                                                <FaUserMd className="text-primary fs-3 mb-2" />

                                                <h6 className="fw-bold mb-0">
                                                    Doctors
                                                </h6>

                                            </div>
                                        </div>

                                        <div className="col-6">
                                            <div className="hero-mini-card text-center">

                                                <FaClock className="text-primary fs-3 mb-2" />

                                                <h6 className="fw-bold mb-0">
                                                    Appointments
                                                </h6>

                                            </div>
                                        </div>

                                        <div className="col-6">
                                            <div className="hero-mini-card text-center">

                                                <FaChartLine className="text-primary fs-3 mb-2" />

                                                <h6 className="fw-bold mb-0">
                                                    Analytics
                                                </h6>

                                            </div>
                                        </div>

                                    </div>

                                </div>

                                {/* FLOATING CARD TWO */}

                                <div className="floating-card floating-card-two">

                                    <FaStethoscope className="text-success me-2" />

                                    <strong>Healthcare Platform</strong>

                                    <div className="small text-secondary mt-1">
                                        Connected hospital operations
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= FEATURES SECTION ================= */}

            <section id="features" className="py-5">

                <div className="container">

                    <div className="section-heading">

                        <span className="section-label">
                            POWERFUL FEATURES
                        </span>

                        <h2 className="section-title">
                            Everything Your Hospital Needs
                        </h2>

                        <p className="section-description">
                            A centralized platform designed to simplify
                            everyday hospital management activities.
                        </p>

                    </div>

                    <div className="row g-4">

                        {features.map((feature, index) => (

                            <div className="col-md-6 col-lg-4" key={index}>

                                <div className="feature-card">

                                    <div className="feature-icon">
                                        {feature.icon}
                                    </div>

                                    <h5>{feature.title}</h5>

                                    <p className="mb-0">
                                        {feature.description}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* ================= ABOUT SECTION ================= */}

            <section className="home-about py-5">

                <div className="container">

                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">

                            <span className="section-label">
                                ABOUT MEDCORE HMS
                            </span>

                            <h2 className="section-title mb-4">
                                Built to Simplify Hospital Operations
                            </h2>

                            <p className="text-secondary lh-lg">
                                MedCore HMS brings essential hospital
                                management activities into one centralized
                                application. It helps authorized staff
                                organize patient information, doctor
                                details, appointments, billing and medical
                                records.
                            </p>

                            <Link to="/login" className="btn hero-primary-btn mt-3">
                                Access Staff Portal <FaArrowRight className="ms-2" />
                            </Link>

                        </div>

                        <div className="col-lg-6">

                            <div className="about-card">

                                <FaShieldAlt className="text-primary fs-1 mb-4" />

                                <h4 className="fw-bold mb-4">
                                    Why Choose MedCore?
                                </h4>

                                {benefits.map((benefit, index) => (

                                    <div className="about-check" key={index}>

                                        <FaCheckCircle />

                                        <span>{benefit}</span>

                                    </div>

                                ))}

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= CALL TO ACTION ================= */}

            <section className="home-cta">

                <div className="container">

                    <FaHeartbeat className="fs-1 mb-4" />

                    <h2 className="mb-3">
                        Smarter Management Starts Here.
                    </h2>

                    <p className="mb-4">
                        Sign in to access the MedCore hospital management portal.
                    </p>

                    <Link to="/login" className="home-cta-btn">
                        Enter Staff Portal <FaArrowRight className="ms-2" />
                    </Link>

                </div>

            </section>

            {/* ================= FOOTER ================= */}

            <footer className="home-footer">

                <div className="container text-center">

                    <h4 className="home-brand mb-2">
                        <FaHospital className="me-2" />
                        MedCore HMS
                    </h4>

                    <p className="text-secondary mb-2">
                        Hospital Management System
                    </p>

                    <small className="text-secondary">
                        © {new Date().getFullYear()} MedCore HMS. All rights reserved.
                    </small>

                </div>

            </footer>

        </div>
    );
}

export default Home;
