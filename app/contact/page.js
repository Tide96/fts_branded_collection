"use client";

import { useState } from "react";

export default function ContactPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        country: "Myanmar",
        address: "",
        phone: "",
        suggestion: "",
    });

    function onChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function onSubmit(e) {
        e.preventDefault();
        alert("Thank you for contacting FTS team!");
        setForm({
            name: "",
            email: "",
            country: "Myanmar",
            address: "",
            phone: "",
            suggestion: "",
        });
    }

    return (
        <main className="form-page">
            <h1>Contact FTS Team</h1>

            <div className="contact-info">
                <p><b>Email:</b> flipthatswitch@gmail.com</p>
                <p><b>Address:</b> Yangon, Myanmar</p>
                <p><b>Phone:</b> 09251032538</p>
            </div>

            <form onSubmit={onSubmit} className="form">
                <input name="name" placeholder="Name" value={form.name} onChange={onChange} required />
                <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />

                <select name="country" value={form.country} onChange={onChange}>
                    <option>Myanmar</option>
                    <option>Thailand</option>
                    <option>US</option>
                    <option>UK</option>
                    <option>Other</option>
                </select>

                <textarea name="address" placeholder="Address" value={form.address} onChange={onChange} />
                <input name="phone" placeholder="Phone Number" value={form.phone} onChange={onChange} />
                <textarea name="suggestion" placeholder="Your suggestion" value={form.suggestion} onChange={onChange} />

                <button>Submit</button>
            </form>
        </main>
    );
}