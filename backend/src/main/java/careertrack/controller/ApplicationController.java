
package careertrack.controller;

import careertrack.entity.Application;
import careertrack.service.ApplicationService;
import jakarta.validation.Valid;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class ApplicationController {

    private final ApplicationService service;

    public ApplicationController(ApplicationService service) {
        this.service = service;
    }

    @GetMapping
    public List<Application> getAllApplications(
            Authentication authentication) {

        String email = authentication.getName();

        return service.getAllApplications(email);
    }

    @GetMapping("/{id}")
    public Application getApplicationById(
            @PathVariable Long id,
            Authentication authentication) {

        String email = authentication.getName();

        return service.getApplicationById(id, email);
    }

    @PostMapping
    public Application addApplication(
            @Valid @RequestBody Application application,
            Authentication authentication) {

        String email = authentication.getName();

        return service.addApplication(application, email);
    }

    @PutMapping("/{id}")
    public Application updateApplication(
            @PathVariable Long id,
            @Valid @RequestBody Application application,
            Authentication authentication) {

        String email = authentication.getName();

        return service.updateApplication(id, application, email);
    }

    @DeleteMapping("/{id}")
    public void deleteApplication(
            @PathVariable Long id,
            Authentication authentication) {

        String email = authentication.getName();

        service.deleteApplication(id, email);
    }
}
