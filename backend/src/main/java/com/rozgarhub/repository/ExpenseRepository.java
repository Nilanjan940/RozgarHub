package com.rozgarhub.repository;

import com.rozgarhub.entity.ExpenseClaim;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ExpenseRepository extends JpaRepository<ExpenseClaim, String> {
    List<ExpenseClaim> findByEmpId(String empId);
    List<ExpenseClaim> findByStatus(String status);
}