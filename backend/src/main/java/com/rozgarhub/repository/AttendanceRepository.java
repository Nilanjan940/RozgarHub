package com.rozgarhub.repository;

import com.rozgarhub.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, String> {
    List<Attendance> findByEmpId(String empId);
    Optional<Attendance> findByEmpIdAndAttendanceDate(String empId, LocalDate date);
    List<Attendance> findByAttendanceDate(LocalDate date);
}