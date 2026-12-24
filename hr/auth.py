"""Password hashing and session tokens. Developer: Abdalmahmoud Adil Alnoor Suliman."""
import hashlib, hmac, secrets

def hash_password(password: str) -> str:
    if len(password or "") < 8:
        raise ValueError("Password must be at least 8 characters")
    salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), 240_000).hex()
    return f"pbkdf2${salt}${digest}"

def verify_password(password: str, stored: str) -> bool:
    try:
        _, salt, digest = stored.split("$", 2)
        candidate = hashlib.pbkdf2_hmac("sha256", (password or "").encode(), bytes.fromhex(salt), 240_000).hex()
        return hmac.compare_digest(candidate, digest)
    except Exception:
        return False

def new_token() -> str:
    return secrets.token_urlsafe(36)

def hash_token(token: str) -> str:
    return hashlib.sha256((token or "").encode()).hexdigest()
