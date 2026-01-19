import React from "react";

function Footer() {
    const footerYear = new Date().getFullYear();
    return (
        <footer>
            <p>Created By Anna Maria Alikakou</p>
            <p>©{footerYear}</p>
        </footer>
    );
}

export default Footer;