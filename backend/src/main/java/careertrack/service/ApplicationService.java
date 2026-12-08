
package careertrack.service;

import careertrack.entity.Application;
import careertrack.repository.ApplicationRepository;
import careertrack.exception.ResourceNotFoundException;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository repository;

    public ApplicationService(ApplicationRepository repository) {
        this.repository = repository;
    }

    public Application addApplication(Application application) {
        return repository.save(application);
    }

    public List<Application> getAllApplications() {
        return repository.findAll();
    }

    public Application getApplicationById(Long id) {
        System.out.println("Checking application ID: " + id);

        return repository.findById(id)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Application not found with ID: " + id
                    )
                );
    }

    public Application updateApplication(
            Long id, Application updatedApplication) {

        Application existing = repository.findById(id)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Application not found with ID: " + id
                    )
                );

        existing.setCompany(updatedApplication.getCompany());
        existing.setRole(updatedApplication.getRole());
        existing.setDate(updatedApplication.getDate());
        existing.setStatus(updatedApplication.getStatus());

        return repository.save(existing);
    }

    public void deleteApplication(Long id) {

        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException(
                "Application not found with ID: " + id
            );
        }

        repository.deleteById(id);
    }
}
