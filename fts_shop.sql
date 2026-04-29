-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 27, 2026 at 11:09 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `fts_shop`
--

-- --------------------------------------------------------

--
-- Table structure for table `cart`
--

CREATE TABLE `cart` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `category` varchar(50) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `image` varchar(500) NOT NULL,
  `description` varchar(500) DEFAULT NULL,
  `rating` decimal(2,1) DEFAULT NULL,
  `stock` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `category`, `price`, `image`, `description`, `rating`, `stock`) VALUES
(1, 'Nike ACG Therma-FIT', 'Hoodie', 120.00, 'https://static.nike.com/a/images/t_PDP_864_v1/f_auto,b_rgb:f5f5f5/74f5f519-630f-4178-8ca4-7930b4fe2a42/acg-therma-fit-allover-print-pullover-hoodie-HGBzVt.png', 'Warm streetwear hoodie for daily outfit.', 4.8, 10),
(2, 'Nike Solo Swoosh', 'Hoodie', 90.00, 'https://static.nike.com/a/images/t_PDP_864_v1/f_auto,b_rgb:f5f5f5/7000b4d9-d15d-4b16-9854-cd87c2470960/solo-swoosh-mens-fleece-hoodie-J2jflV.png', 'Simple and comfortable Nike hoodie.', 4.6, 15),
(3, 'Nike x Stussy 8 Ball T-shirt', 'T-Shirt', 95.00, 'https://images.stockx.com/images/Nike-x-Stussy-8-Ball-T-shirt-Multi.jpg?fit=fill&bg=FFFFFF&w=480&h=320&fm=avif&auto=compress&dpr=1&trim=color&updated_at=1659582108&q=80', 'Streetwear collaboration t-shirt.', 4.7, 8),
(4, 'Nike x NOCTA Basketball T-shirt', 'T-Shirt', 84.00, 'https://images.stockx.com/images/Nike-x-Nocta-Basketball-T-shirt-Black.jpg?fit=fill&bg=FFFFFF&w=480&h=320&fm=avif&auto=compress&dpr=1&trim=color&updated_at=1658905518&q=80', 'Black basketball style t-shirt.', 4.5, 12),
(5, 'POPLIN SHIRT', 'Shirt', 35.90, 'https://static.zara.net/photos///2022/I/0/1/p/3666/172/630/2/w/750/3666172630_6_1_1.jpg?ts=1659609146281', 'Clean poplin shirt for casual wear.', 4.3, 20),
(6, 'Levi Skinny Jeans', 'Pants', 33.99, 'https://levi.co.th/cdn/shop/products/levis-levis-mens-510-skinny-jeans-055100732_02_Back_860x945_crop_center.progressive.jpg?v=1703085335', 'Basic skinny jeans.', 4.4, 18);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cart`
--
ALTER TABLE `cart`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `cart`
--
ALTER TABLE `cart`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `cart`
--
ALTER TABLE `cart`
  ADD CONSTRAINT `cart_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
