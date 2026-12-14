
package careertrack.repository;

import careertrack.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ApplicationRepository
        extends JpaRepository<Application, Long> {

    // Fetch applications belonging to a particular user
    List<Application> findAllByUserEmail(String email);

    // Fetch a particular application only if it belongs to that user
    Optional<Application> findByIdAndUserEmail(Long id, String email);

}
