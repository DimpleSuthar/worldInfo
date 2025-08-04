export const Contact=()=>{
    function handleFormsubmit(event) {
        event.preventDefault(); 
        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData.entries());    
        console.log(data); // For demonstration, you can handle the data as needed
        // e.g., send it to a server or display a success message   
        alert("Thank you for your message! We will get back to you soon.");
        event.target.reset(); // Reset the form after submission
    }
    return(
        <section className="container container-contact">
            <div>
                <h2 className="heading contact-heading">Contact Us</h2>
                <p className="contact-description">If you have any questions or feedback, feel free to reach out to us!</p>
                <form onSubmit={handleFormsubmit} className="contact-form">
                    <div className="form-group">
                        <label htmlFor="name">Name:</label>
                        <input type="text" id="name" name="name" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input type="email" id="email" name="email" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message:</label>
                        <textarea id="message" name="message" rows="4" required></textarea>
                    </div>
                    <button className="contact-button" type="submit">Send Message</button>
                </form>
            </div>

        </section>
    )
}