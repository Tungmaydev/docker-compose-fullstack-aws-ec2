

GRANT ALL PRIVILEGES ON *.* TO 'parichart'@'%';

CREATE TABLE `register` (
	id INT PRIMARY KEY 	AUTO_INCREMENT,
   name VARCHAR(50),
   email VARCHAR(50),
   password VARCHAR(100)
);

