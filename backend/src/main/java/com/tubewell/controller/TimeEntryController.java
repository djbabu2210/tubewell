package com.tubewell.controller;

import com.tubewell.dto.TimeEntryDTO;
import com.tubewell.service.TimeEntryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/time-entries")
@CrossOrigin(origins = "http://localhost:4200")
public class TimeEntryController {

    @Autowired
    private TimeEntryService timeEntryService;

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<TimeEntryDTO>> getTimeEntriesByCustomerId(@PathVariable Long customerId) {
        List<TimeEntryDTO> timeEntries = timeEntryService.getTimeEntriesByCustomerId(customerId);
        return ResponseEntity.ok(timeEntries);
    }

    @PostMapping
    public ResponseEntity<TimeEntryDTO> createTimeEntry(@RequestBody TimeEntryDTO timeEntryDTO) {
        TimeEntryDTO createdTimeEntry = timeEntryService.createTimeEntry(timeEntryDTO);
        if (createdTimeEntry != null) {
            return ResponseEntity.ok(createdTimeEntry);
        }
        return ResponseEntity.badRequest().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<TimeEntryDTO> updateTimeEntry(@PathVariable Long id, @RequestBody TimeEntryDTO timeEntryDTO) {
        TimeEntryDTO updatedTimeEntry = timeEntryService.updateTimeEntry(id, timeEntryDTO);
        if (updatedTimeEntry != null) {
            return ResponseEntity.ok(updatedTimeEntry);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTimeEntry(@PathVariable Long id) {
        boolean deleted = timeEntryService.deleteTimeEntry(id);
        if (deleted) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
