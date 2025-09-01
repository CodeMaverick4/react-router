const ContactUs = () => {
    return (
        <div className="main-content">
            <div className="contact-us-form">
                <form action="">
                    <div>
                        <div className="input-css">
                            <label htmlFor="">Name</label>
                            <input type="text" />
                        </div>

                        <div className="input-css">
                            <label htmlFor="">Email</label>
                            <input type="email" />
                        </div>

                        <div className="input-css">
                            <label htmlFor="">Password</label>
                            <input type="password" />
                        </div>
                        <button>Submit</button>

                    </div>
                </form>
            </div>
        </div>
    )
}

export default ContactUs