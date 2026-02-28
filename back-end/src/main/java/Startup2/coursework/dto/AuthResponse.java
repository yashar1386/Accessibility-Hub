package Startup2.coursework.dto;

public class AuthResponse {
    private String token;
    private String email;
    private String businessName;

    public AuthResponse() {}

    public AuthResponse(String token, String email, String businessName) {
        this.token = token;
        this.email = email;
        this.businessName = businessName;
    }

    // Getters and setters
    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getBusinessName() {
        return businessName;
    }

    public void setBusinessName(String businessName) {
        this.businessName = businessName;
    }
}