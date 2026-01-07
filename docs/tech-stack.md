# 웹 서비스 기술 스택 분석 문서

## 개요
본 문서는 Todo 웹 애플리케이션에서 사용된 기술 스택을 분석한 문서입니다.

## 기본 정보

### 프로젝트 정보
- **프로젝트명**: boot-demo2
- **Java 버전**: 1.8 (Java 8)
- **빌드 도구**: Gradle 5.6.4
- **패키징 타입**: WAR

## Spring Framework

### Spring Boot 버전
- **버전**: 2.1.18.RELEASE
- **의존성 관리**: io.spring.dependency-management 1.0.6.RELEASE

### 주요 Spring Boot Starter
- `spring-boot-starter-web`: 웹 애플리케이션 개발을 위한 스타터
- `spring-boot-starter-data-jpa`: JPA를 사용한 데이터베이스 접근
- `spring-boot-starter-tomcat`: 내장 Tomcat 서버 (providedRuntime)
- `spring-boot-devtools`: 개발 도구

## Servlet 기술

### Servlet 사용 여부
**✅ Servlet이 사용되고 있습니다.**

### Servlet 사용 근거
1. **ServletInitializer 클래스 존재**
   - 파일 위치: `src/main/java/com/example/demo2/ServletInitializer.java`
   - `SpringBootServletInitializer`를 상속받아 WAR 파일로 배포 가능하도록 구현
   - 이는 외부 Servlet 컨테이너(예: 외부 Tomcat)에 배포할 때 필요

2. **WAR 패키징**
   - `build.gradle`에 `id 'war'` 플러그인 사용
   - `providedRuntime 'org.springframework.boot:spring-boot-starter-tomcat'` 설정
   - WAR 파일로 패키징되어 Servlet 컨테이너에서 실행 가능

3. **Spring Boot 내부 구조**
   - Spring Boot는 내부적으로 Servlet 기반으로 동작
   - `@RestController`, `@RequestMapping` 등의 어노테이션은 Servlet API 위에서 동작

### Servlet 컨테이너
- **컨테이너**: Apache Tomcat
- **버전**: 9.0.39 (의존성 트리에서 확인)
- **Servlet API 버전**: 4.0 (Tomcat 9.0이 지원하는 버전)

### Servlet API 패키지
Spring Boot 2.1.18은 **javax** 패키지를 사용합니다.

#### javax vs jakarta
- **javax**: Java EE/Jakarta EE의 기존 패키지 네임스페이스
- **jakarta**: Java EE가 Eclipse Foundation으로 이전되면서 변경된 패키지 네임스페이스
- **Spring Boot 2.x**: javax 패키지 사용
- **Spring Boot 3.x**: jakarta 패키지 사용 (Java 17+ 요구)

## JPA (Java Persistence API)

### JPA 구현
- **패키지**: `javax.persistence.*`
- **사용 어노테이션**:
  - `@Entity`
  - `@Id`
  - `@GeneratedValue`
  - `@PrePersist`
  - `@PreUpdate`

### JPA 구현체
- Spring Boot 2.1.18은 기본적으로 **Hibernate**를 JPA 구현체로 사용

### 데이터베이스
- **H2 Database**: 인메모리 데이터베이스
- **버전**: build.gradle의 `runtimeOnly 'com.h2database:h2'`로 관리

## 웹 계층 기술

### REST API
- **컨트롤러**: `@RestController` 사용
- **HTTP 메서드 매핑**:
  - `@GetMapping`: GET 요청
  - `@PostMapping`: POST 요청
  - `@PutMapping`: PUT 요청
  - `@DeleteMapping`: DELETE 요청

### CORS 설정
- `@CrossOrigin(origins = "*")`: 모든 오리진에서의 요청 허용

### HTTP 응답
- `ResponseEntity<T>`: HTTP 상태 코드와 본문을 포함한 응답 객체 사용

## 프론트엔드 기술

### 정적 리소스
- **위치**: `src/main/resources/static/`
- **파일**:
  - `index.html`: 메인 HTML 페이지
  - `style.css`: 스타일시트
  - `app.js`: JavaScript 로직

### 기술 스택
- **HTML5**: 마크업
- **CSS3**: 스타일링 (Flexbox, Grid, Gradient 등 사용)
- **Vanilla JavaScript**: 프레임워크 없이 순수 JavaScript 사용
- **Fetch API**: REST API 호출

## 빌드 및 배포

### 빌드 도구
- **Gradle**: 5.6.4
- **Java 컴파일러**: 1.8

### 패키징
- **타입**: WAR (Web Application Archive)
- **파일명**: `boot-demo2-0.0.1-SNAPSHOT.war`

### 배포 방식
1. **내장 서버 실행**: `gradlew bootRun` 또는 실행 가능한 JAR/WAR
2. **외부 Servlet 컨테이너 배포**: WAR 파일을 외부 Tomcat 등에 배포

## 기술 스택 요약

| 항목 | 기술/버전 | 비고 |
|------|----------|------|
| Java | 1.8 | Java 8 |
| Spring Boot | 2.1.18.RELEASE | |
| Servlet API | 4.0 | javax 패키지 사용 |
| Servlet 컨테이너 | Tomcat 9.0.39 | 내장 또는 외부 배포 |
| JPA | javax.persistence | Hibernate 구현체 |
| 데이터베이스 | H2 | 인메모리 |
| 빌드 도구 | Gradle 5.6.4 | |
| 패키징 | WAR | |
| 프론트엔드 | HTML5, CSS3, Vanilla JS | |

## 주요 확인 사항

### ✅ Servlet 사용 확인
- `ServletInitializer` 클래스 존재
- WAR 패키징 사용
- Spring Boot는 내부적으로 Servlet 기반

### ✅ javax 패키지 사용
- `javax.persistence.*` 어노테이션 사용
- Spring Boot 2.1.18은 javax 기반
- jakarta는 Spring Boot 3.0+에서 사용

### ✅ Servlet API 버전
- Tomcat 9.0.39 사용
- Servlet API 4.0 지원

## 참고 사항

1. **Spring Boot 2.x → 3.x 마이그레이션 시 주의사항**
   - javax → jakarta 패키지 변경 필요
   - Java 17 이상 요구
   - Servlet API 5.0 사용

2. **WAR 배포 시**
   - `ServletInitializer` 클래스가 필수
   - 외부 Servlet 컨테이너의 Servlet API 버전 확인 필요

3. **개발 환경**
   - 내장 Tomcat으로 개발 가능
   - `spring-boot-devtools`로 핫 리로드 지원

---
**문서 작성일**: 2026-01-07  
**프로젝트 버전**: 0.0.1-SNAPSHOT

