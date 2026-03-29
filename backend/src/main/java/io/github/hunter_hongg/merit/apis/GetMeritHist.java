package io.github.hunter_hongg.merit.apis;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.beans.factory.annotation.Autowired;

import io.github.hunter_hongg.merit.sql.data.MeritHistory;
import io.github.hunter_hongg.merit.sql.repo.MeritHistoryRepository;

@RestController
public class GetMeritHist {
    @Autowired
    private MeritHistoryRepository meritHistoryRepository;
    
    @GetMapping("/api/merit/history")
    public List<MeritHistory> getMeritHist() {
        return meritHistoryRepository.findAll();
    }
}