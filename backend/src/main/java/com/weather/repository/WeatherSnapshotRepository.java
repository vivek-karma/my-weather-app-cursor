package com.weather.repository;

import com.weather.entity.WeatherSnapshot;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface WeatherSnapshotRepository extends JpaRepository<WeatherSnapshot, Long> {

    Optional<WeatherSnapshot> findFirstByLocationOrderByRecordedAtDesc(String location);

    @Query("SELECT w FROM WeatherSnapshot w WHERE w.location = :location AND w.recordedAt >= :since ORDER BY w.recordedAt ASC")
    List<WeatherSnapshot> findByLocationAndRecordedAtAfterOrderByRecordedAtAsc(String location, Instant since);

    List<WeatherSnapshot> findByLocationOrderByRecordedAtDesc(String location, org.springframework.data.domain.Pageable pageable);
}
