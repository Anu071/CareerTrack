
package careertrack.controller;

import careertrack.entity.Application;
import careertrack.service.ApplicationService;
import jakarta.validation.Valid;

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

    // Get all applications
    @GetMapping
    public List<Application> getAllApplications() {
        return service.getAllApplications();
    }

    // Get application by ID
    @GetMapping("/{id}")
    public Application getApplicationById(@PathVariable Long id) {
        return service.getApplicationById(id);
    }

    // Add application
   @PostMapping
    public Application addApplication(
        @Valid @RequestBody Application application) {
    return service.addApplication(application);
}

    // Update application
   @PutMapping("/{id}")
    public Application updateApplication(
        @PathVariable Long id,
        @Valid @RequestBody Application application) {
    return service.updateApplication(id, application);
}

    // Delete application
    @DeleteMapping("/{id}")
    public void deleteApplication(@PathVariable Long id) {
        service.deleteApplication(id);
    }
}
