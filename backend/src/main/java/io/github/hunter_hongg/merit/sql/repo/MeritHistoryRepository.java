package io.github.hunter_hongg.merit.sql.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import io.github.hunter_hongg.merit.sql.data.MeritHistory;

public interface MeritHistoryRepository extends JpaRepository<MeritHistory, Long> {
}