

package com.example.appforsale.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.appforsale.entity.App;

public interface AppRepository extends JpaRepository<App, Long> { // ✅ FIXED

    List<App> findByStatus(String status);

    long countByStatus(String status);

    List<App> findByStatusOrderByTitleAsc(String status);
}