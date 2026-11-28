function WhatsAppButton() {
    return (
        <a
            href="https://wa.me/573001234567"
            target="_blank"
            rel="noreferrer"
            style={{
                position: "fixed",
                right: "24px",
                bottom: "24px",
                width: "62px",
                height: "62px",
                borderRadius: "50%",
                background: "#25D366",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
                zIndex: 999,
                fontSize: "1.8rem",
                textDecoration: "none",
            }}
            aria-label="WhatsApp"
        >
            WhatsApp
        </a>
    );
}

export default WhatsAppButton;
