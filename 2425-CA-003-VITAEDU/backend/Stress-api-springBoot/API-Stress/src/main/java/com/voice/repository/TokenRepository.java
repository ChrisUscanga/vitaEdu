package com.voice.repository;
import com.voice.model.token.Token;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface TokenRepository extends JpaRepository<Token, Long> {

    // Método que necesita tu JwtService
    Optional<Token> findByAccessToken(String accessToken);

    // Consulta para encontrar todos los tokens válidos de un usuario
    @Query("SELECT t FROM Token t WHERE t.user.id = :userId AND t.loggedOut = false")
    List<Token> findAllValidTokensByUser(Long userId);

    // Consulta para encontrar todos los tokens de un usuario
    @Query("SELECT t FROM Token t WHERE t.user.id = :userId")
    List<Token> findByUserId(Long userId);
}