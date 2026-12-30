package fr.hitechacademy.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import fr.hitechacademy.seo.SeoAgentTokenFilter;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.authentication.www.BasicAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // Authentification basique : un seul compte admin, défini par configuration
    @Bean
    public UserDetailsService userDetailsService(
            @Value("${app.admin.email}") String adminEmail,
            @Value("${app.admin.password}") String adminPassword,
            PasswordEncoder passwordEncoder) {
        return new InMemoryUserDetailsManager(
                User.withUsername(adminEmail)
                        .password(passwordEncoder.encode(adminPassword))
                        .roles("ADMIN")
                        .build());
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http, SeoAgentTokenFilter seoAgentTokenFilter)
            throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        // Réclamation publique
                        .requestMatchers(HttpMethod.POST, "/complaints").permitAll()
                        // Questionnaires de satisfaction (lien emailé, jeton = UUID d'invitation)
                        .requestMatchers(HttpMethod.GET, "/satisfaction/*").permitAll()
                        .requestMatchers(HttpMethod.POST, "/satisfaction/*").permitAll()
                        // Auto-évaluation du formateur (même mécanique de jeton)
                        .requestMatchers(HttpMethod.GET, "/trainer-evaluation/*").permitAll()
                        .requestMatchers(HttpMethod.POST, "/trainer-evaluation/*").permitAll()
                        // Lead « livre IA offert » (fin des articles de blog)
                        .requestMatchers(HttpMethod.POST, "/leads/book").permitAll()
                        // Page Contact : message ou demande de rendez-vous
                        .requestMatchers(HttpMethod.POST, "/leads/contact").permitAll()
                        // Parcours public : dépôt d'une demande puis questionnaire d'analyse du besoin
                        .requestMatchers(HttpMethod.POST, "/registrations").permitAll()
                        .requestMatchers(HttpMethod.GET, "/registrations/*/public").permitAll()
                        .requestMatchers(HttpMethod.POST, "/registrations/*/needs-analysis").permitAll()
                        .requestMatchers(HttpMethod.POST, "/registrations/*/sponsor-survey").permitAll()
                        .requestMatchers(HttpMethod.POST, "/registrations/*/trainees").permitAll()
                        .requestMatchers(HttpMethod.GET, "/registrations/positioning-test").permitAll()
                        .requestMatchers(HttpMethod.POST, "/registrations/*/positioning-test").permitAll()
                        .requestMatchers(HttpMethod.POST, "/registrations/*/trainees/*/positioning-test").permitAll()
                        .requestMatchers(HttpMethod.GET, "/registrations/final-evaluation").permitAll()
                        .requestMatchers(HttpMethod.POST, "/registrations/*/final-evaluation").permitAll()
                        .requestMatchers(HttpMethod.POST, "/registrations/*/trainees/*/final-evaluation").permitAll()
                        // Blog public : articles SEO publiés, servis à la SPA
                        .requestMatchers(HttpMethod.GET, "/blog/**").permitAll()
                        .requestMatchers("/actuator/health/**", "/actuator/health").permitAll()
                        // Dispatch d'erreur Spring (sinon les 400/404/409 publics ressortent en 401)
                        .requestMatchers("/error").permitAll()
                        // API de l'orchestrateur SEO : token de service (ou admin)
                        .requestMatchers("/seo/**").hasAnyRole("SEO_AGENT", "ADMIN")
                        // Espace admin (basic auth)
                        .anyRequest().authenticated()
                )
                // Bearer SEO_AGENT_TOKEN → rôle SEO_AGENT (routes /seo/**)
                .addFilterBefore(seoAgentTokenFilter, BasicAuthenticationFilter.class)
                // API : 401 JSON, jamais de redirection vers une page de login
                .exceptionHandling(ex -> ex.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
                .formLogin(form -> form.disable())
                .httpBasic(basic -> {});

        return http.build();
    }
}
