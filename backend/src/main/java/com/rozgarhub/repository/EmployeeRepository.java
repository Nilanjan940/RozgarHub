package com.rozgarhub.repository;

import com.rozgarhub.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, String> {
    Optional<Employee> findByEmail(String email);
    List<Employee> findByDeptId(String deptId);
    List<Employee> findByEmployeeStatus(String status);
    boolean existsByEmail(String email);
}