
package careertrack.service;

import careertrack.entity.Application;
import careertrack.entity.User;
import careertrack.repository.ApplicationRepository;
import careertrack.repository.UserRepository;
import careertrack.exception.ResourceNotFoundException;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository repository;
    private final UserRepository userRepository;

    public ApplicationService(
            ApplicationRepository repository,
            UserRepository userRepository) {
        this.repository = repository;
        this.userRepository = userRepository;
    }

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new ResourceNotFoundException("User not found")
                );
    }

    public Application addApplication(
            Application application, String email) {

        User user = getUserByEmail(email);
        application.setUser(user);

        return repository.save(application);
    }

    public List<Application> getAllApplications(String email) {
        return repository.findAllByUserEmail(email);
    }

    public Application getApplicationById(
            Long id, String email) {

        return repository.findByIdAndUserEmail(id, email)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Application not found"
                    )
                );
    }

    public Application updateApplication(
            Long id, Application updatedApplication,
            String email) {

        Application existing =
                getApplicationById(id, email);

        existing.setCompany(updatedApplication.getCompany());
        existing.setRole(updatedApplication.getRole());
        existing.setDate(updatedApplication.getDate());
        existing.setStatus(updatedApplication.getStatus());

        return repository.save(existing);
    }

    public void deleteApplication(Long id, String email) {

        Application existing =
                getApplicationById(id, email);

        repository.delete(existing);
    }
}
