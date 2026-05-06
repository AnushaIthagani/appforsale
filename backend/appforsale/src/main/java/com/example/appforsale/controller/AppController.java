






package com.example.appforsale.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.appforsale.entity.App;
import com.example.appforsale.entity.Notification;
import com.example.appforsale.repository.AppRepository;
import com.example.appforsale.repository.NotificationRepository;

@RestController
@RequestMapping("/api/apps")
@CrossOrigin(origins = "*")
public class AppController {

    @Autowired private AppRepository appRepository;
    @Autowired private NotificationRepository notificationRepository;

    // ── Upload ────────────────────────────────────────────────────────
    @PostMapping("/upload")
    public ResponseEntity<?> uploadApp(@RequestBody App app) {

        // Status set — frontend నుండి వస్తే use చేయి, లేకపోతే PENDING
        if (app.getStatus() == null || app.getStatus().isBlank()) {
            app.setStatus("PENDING");
        }

        // First image as primary imageUrl (backward compat)
        if (app.getImageUrls() != null && !app.getImageUrls().isEmpty()) {
            app.setImageUrl(app.getImageUrls().get(0));
        }

        App saved = appRepository.save(app);

        // ✅ User submit అయినప్పుడు మాత్రమే ADMIN కి notification
        // Admin direct publish అయినప్పుడు ADMIN notification వద్దు
        if (!"APPROVED".equalsIgnoreCase(app.getStatus())) {
            Notification adminNotif = new Notification();
            adminNotif.setTitle("New App Submitted: " + app.getTitle());
            adminNotif.setMessage(
                "\"" + app.getTitle() + "\" submitted by " + app.getOwnerName() +
                " (" + app.getOwnerEmail() + ") — Category: \"" + app.getCategory() + "\"" +
                " — Price: ₹" + (app.getPrice() != null ? app.getPrice().longValue() : 0)
            );
            adminNotif.setType("SUBMISSION");
            adminNotif.setRole("ADMIN");
            adminNotif.setRead(false);
            notificationRepository.save(adminNotif);
        }

        return ResponseEntity.ok(Map.of("message", "App submitted", "id", saved.getId()));
    }

    // ── Get approved apps (marketplace) ──────────────────────────────
    @GetMapping
    public ResponseEntity<List<App>> getApprovedApps() {
        return ResponseEntity.ok(appRepository.findByStatus("APPROVED"));
    }

    // ── Get pending apps (admin queue) ────────────────────────────────
    @GetMapping("/pending")
    public ResponseEntity<List<App>> getPendingApps() {
        return ResponseEntity.ok(appRepository.findByStatus("PENDING"));
    }

    // ── Approve ───────────────────────────────────────────────────────
    @PutMapping("/{id}/approve")
    public ResponseEntity<?> approveApp(@PathVariable Long id) {
        App app = appRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("App not found"));
        app.setStatus("APPROVED");
        appRepository.save(app);

        // ✅ ADMIN కి notification వద్దు — admin approve చేసాడు కాబట్టి అతనికే చెప్పక్కర్లేదు

        // ✅ USER కి మాత్రమే notification — app owner కి
        Notification userNotif = new Notification();
        userNotif.setTitle("✅ Your App is Approved!");
        userNotif.setMessage(
            "Your app \"" + app.getTitle() + "\" has been approved and is now live in the marketplace."
        );
        userNotif.setType("APPROVED");
        userNotif.setRole("USER");
        userNotif.setTargetEmail(app.getOwnerEmail());
        userNotif.setRead(false);
        notificationRepository.save(userNotif);

        return ResponseEntity.ok(Map.of("message", "Approved"));
    }

    // ── Reject ────────────────────────────────────────────────────────
    @PutMapping("/{id}/reject")
    public ResponseEntity<?> rejectApp(@PathVariable Long id) {
        App app = appRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("App not found"));
        app.setStatus("REJECTED");
        appRepository.save(app);

        // ✅ ADMIN కి notification వద్దు — admin reject చేసాడు కాబట్టి అతనికే చెప్పక్కర్లేదు

        // ✅ USER కి మాత్రమే notification — app owner కి
        Notification userNotif = new Notification();
        userNotif.setTitle("❌ App Rejected");
        userNotif.setMessage(
            "Your app \"" + app.getTitle() + "\" was reviewed and could not be approved at this time."
        );
        userNotif.setType("REJECTED");
        userNotif.setRole("USER");
        userNotif.setTargetEmail(app.getOwnerEmail());
        userNotif.setRead(false);
        notificationRepository.save(userNotif);

        return ResponseEntity.ok(Map.of("message", "Rejected"));
    }

    // ── Stats ─────────────────────────────────────────────────────────
    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        try {
            Map<String, Long> stats = new HashMap<>();
            stats.put("pending",  appRepository.countByStatus("PENDING"));
            stats.put("approved", appRepository.countByStatus("APPROVED"));
            stats.put("rejected", appRepository.countByStatus("REJECTED"));
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }
}