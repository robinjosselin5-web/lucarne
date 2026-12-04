-- Schéma de la base Lucarne (MPD validé le 22/11/2026, doc « Lucarne — MCD »).
-- Ordre de création : les tables référencées avant celles qui les référencent.
-- Aucune donnée ici : les données de démonstration sont dans les seeders.

CREATE TABLE IF NOT EXISTS `user` (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  pseudo VARCHAR(50) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'contributor', 'admin') NOT NULL DEFAULT 'user',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  terms_accepted_at DATETIME NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_user_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS team (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  city VARCHAR(100) NULL,
  logo_url VARCHAR(255) NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_team_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS game (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  game_date DATETIME NOT NULL,
  location VARCHAR(150) NULL,
  competition VARCHAR(100) NOT NULL,
  home_score TINYINT UNSIGNED NULL,
  away_score TINYINT UNSIGNED NULL,
  score_status ENUM('non_inscrit', 'propose', 'valide') NOT NULL DEFAULT 'non_inscrit',
  home_team_id INT UNSIGNED NOT NULL,
  away_team_id INT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  KEY idx_game_date (game_date),
  KEY idx_game_score_status (score_status),
  CONSTRAINT fk_game_home_team FOREIGN KEY (home_team_id) REFERENCES team (id),
  CONSTRAINT fk_game_away_team FOREIGN KEY (away_team_id) REFERENCES team (id),
  CONSTRAINT chk_game_teams CHECK (home_team_id <> away_team_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS score_proposal (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  home_score TINYINT UNSIGNED NOT NULL,
  away_score TINYINT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  game_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_score_proposal_game FOREIGN KEY (game_id) REFERENCES game (id) ON DELETE CASCADE,
  CONSTRAINT fk_score_proposal_user FOREIGN KEY (user_id) REFERENCES `user` (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS contributor_request (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  motivation TEXT NOT NULL,
  status ENUM('en_attente', 'acceptee', 'refusee') NOT NULL DEFAULT 'en_attente',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  processed_at DATETIME NULL,
  user_id INT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_contributor_request_user FOREIGN KEY (user_id) REFERENCES `user` (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS contact_message (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  is_processed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;