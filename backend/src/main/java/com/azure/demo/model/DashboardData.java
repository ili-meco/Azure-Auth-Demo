package com.azure.demo.model;

public class DashboardData {
    private long totalCustomers;
    private long activeOnboardings;
    private long completedToday;
    private String successRate;
    
    public DashboardData() {}
    
    public DashboardData(long totalCustomers, long activeOnboardings, long completedToday, String successRate) {
        this.totalCustomers = totalCustomers;
        this.activeOnboardings = activeOnboardings;
        this.completedToday = completedToday;
        this.successRate = successRate;
    }
    
    // Getters and Setters
    public long getTotalCustomers() { return totalCustomers; }
    public void setTotalCustomers(long totalCustomers) { this.totalCustomers = totalCustomers; }
    
    public long getActiveOnboardings() { return activeOnboardings; }
    public void setActiveOnboardings(long activeOnboardings) { this.activeOnboardings = activeOnboardings; }
    
    public long getCompletedToday() { return completedToday; }
    public void setCompletedToday(long completedToday) { this.completedToday = completedToday; }
    
    public String getSuccessRate() { return successRate; }
    public void setSuccessRate(String successRate) { this.successRate = successRate; }
}
