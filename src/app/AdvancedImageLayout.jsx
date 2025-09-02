'use client';
import { AnimatePresence, cubicBezier, motion, useInView } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';

const AdvancedImageLayoutComponent = () => {
	const [viewMode, setViewMode] = useState('list');
	const [windowWidth, setWindowWidth] = useState(0);
	const containerRef = useRef(null);

	// Sample image data with more details
	const images = [
		{ id: 1, src: '/image-1.jpg', alt: 'Sunset Mountain', title: 'Mountain Vista' },
		{ id: 2, src: '/image-2.jpg', alt: 'Ocean Wave', title: 'Ocean Waves' },
		{ id: 3, src: '/image-3.jpg', alt: 'Forest Path', title: 'Forest Trail' },
		{ id: 4, src: '/image-4.jpg', alt: 'City Skyline', title: 'Urban View' },
		{ id: 5, src: '/image-5.jpg', alt: 'Desert Dunes', title: 'Desert Landscape' },
		{ id: 6, src: '/image-6.jpg', alt: 'Snowy Peaks', title: 'Winter Mountains' },
		{ id: 7, src: '/image-7.jpg', alt: 'Lush Valley', title: 'Green Valley' },
	];

	// Track window width for dynamic item sizing
	useEffect(() => {
		const update = () => setWindowWidth(window.innerWidth || 0);
		update();
		window.addEventListener('resize', update);
		return () => window.removeEventListener('resize', update);
	}, []);

	const itemWidth = images.length > 0 && windowWidth > 0 ? windowWidth / images.length : 0;

	const itemVariants = {
		hidden: { y: 50, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: {
				type: 'spring',
				stiffness: 300,
				damping: 30,
			},
		},
	};

	return (
		<div className='advanced-container' ref={containerRef}>
			{/* Enhanced Toggle Buttons with Icons */}
			<div className='enhanced-button-container'>
				<motion.button
					variants={itemVariants}
					onClick={() => setViewMode('list')}
					className={`enhanced-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
					whileHover={{ scale: 1.05, y: -2 }}
					whileTap={{ scale: 0.95 }}
				>
					<span className='btn-icon'>📋</span>
					List View
				</motion.button>

				<motion.button
					variants={itemVariants}
					onClick={() => setViewMode('carousel')}
					className={`enhanced-toggle-btn ${viewMode === 'carousel' ? 'active' : ''}`}
					whileHover={{ scale: 1.05, y: -2 }}
					whileTap={{ scale: 0.95 }}
				>
					<span className='btn-icon'>🎠</span>
					Carousel View
				</motion.button>
			</div>

			{/* Enhanced Image Container with Modal */}
			<AnimatePresence mode='wait'>
				{viewMode === 'list' ? (
					<motion.div key='enhanced-list' className='enhanced-list-container'>
						{images.map((image, index) => (
							<motion.div
								key={`enhanced-list-${image.id}`}
								layoutId={`enhanced-image-${image.id}`}
								className='enhanced-list-item'
								// exit={{
								// 	position: 'fixed',
								// 	top: '50%',
								// 	left: '50%',
								// 	x: '-50%',
								// 	y: '-50%',
								// }}
								transition={{
									duration: 1.6,
									delay: 0.05 * index,
									ease: cubicBezier(0.83, 0, 0.17, 1),
								}}
							>
								<img src={image.src} alt={image.alt} className='enhanced-image' />
								<div className='image-overlay'>
									<h3>{image.title}</h3>
								</div>
							</motion.div>
						))}
					</motion.div>
				) : (
					<motion.div key='enhanced-carousel' className='enhanced-carousel-container'>
						{images.map((image, index) => (
							<motion.div
								key={`enhanced-carousel-${image.id}`}
								layoutId={`enhanced-image-${image.id}`}
								className='enhanced-carousel-item'
								style={{
									width: itemWidth || undefined,
									minWidth: itemWidth || undefined,
									maxWidth: itemWidth || undefined,
									flex: '0 0 auto',
								}}
								animate={{
									x: itemWidth ? (index - (images.length - 1) / 2) * itemWidth : 0,
								}}
								exit={{
									top: '50%',
									left: '50%',
									x: '-50%',
									y: '-50%',
									scale: 1.5,
								}}
								transition={{
									duration: 1.6,
									delay: 0.05 * index,
									ease: cubicBezier(0.83, 0, 0.17, 1),
								}}
							>
								<img src={image.src} alt={image.alt} className='enhanced-image' />
								<div className='carousel-overlay'>
									<h4>{image.title}</h4>
								</div>
							</motion.div>
						))}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default AdvancedImageLayoutComponent;
