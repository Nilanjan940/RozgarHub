package com.rozgarhub.repository;

import com.rozgarhub.entity.LeaveRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LeaveRepository extends JpaRepository<LeaveRequest, String> {
    List<LeaveRequest> findByEmpId(String empId);
    List<LeaveRequest> findByLeaveStatus(String status);
}