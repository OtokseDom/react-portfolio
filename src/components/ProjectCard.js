import { useState } from "react";
import { Col, Modal } from "react-bootstrap";

export const ProjectCard = ({ title, description, imgUrl, images = [] }) => {
	const [show, setShow] = useState(false);
	const [currentIndex, setCurrentIndex] = useState(0);

	// Use images array if provided, otherwise use single imgUrl
	const imageList = images.length > 0 ? images : [imgUrl];
	const currentImg = imageList[currentIndex];

	const handleClose = () => setShow(false);
	const handleShow = () => {
		setCurrentIndex(0);
		setShow(true);
	};

	const handleNext = () => {
		setCurrentIndex((prev) => (prev + 1) % imageList.length);
	};

	const handlePrev = () => {
		setCurrentIndex((prev) => (prev - 1 + imageList.length) % imageList.length);
	};

	const hasMultipleImages = imageList.length > 1;

	return (
		<Col sm={6} md={4}>
			<div className="proj-imgbx" onClick={handleShow} style={{ cursor: "pointer" }}>
				<img src={imgUrl} alt="project" />
				<div className="proj-txtx">
					<h4>{title}</h4>
					<span>{description}</span>
				</div>
			</div>

			{/* Modal */}
			<Modal show={show} onHide={handleClose} centered size="lg" dialogClassName="modal-dark">
				<Modal.Body
					style={{
						backgroundColor: "#121212",
						textAlign: "center",
						padding: "0",
						position: "relative",
						overflow: "hidden",
					}}
				>
					{/* Close Button (X) - Top Right */}
					<button
						onClick={handleClose}
						style={{
							position: "absolute",
							top: "1rem",
							right: "1rem",
							zIndex: 10,
							backgroundColor: "rgba(255, 255, 255, 0.2)",
							border: "none",
							color: "white",
							fontSize: "1.5rem",
							width: "2.5rem",
							height: "2.5rem",
							borderRadius: "50%",
							cursor: "pointer",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							transition: "all 0.3s ease",
						}}
						onMouseEnter={(e) => {
							e.target.style.backgroundColor = "rgba(255, 255, 255, 0.3)";
							e.target.style.transform = "scale(1.1)";
						}}
						onMouseLeave={(e) => {
							e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
							e.target.style.transform = "scale(1)";
						}}
						title="Close"
					>
						✕
					</button>

					{/* Main Image Container with Side Navigation */}
					<div
						style={{
							position: "relative",
							width: "100%",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							padding: "2rem 0 1rem 0",
						}}
					>
						{/* Left Arrow Button */}
						{hasMultipleImages && (
							<button
								onClick={handlePrev}
								style={{
									position: "absolute",
									left: "0",
									top: "0",
									bottom: "0",
									width: "60px",
									backgroundColor: "transparent",
									border: "none",
									color: "white",
									fontSize: "2rem",
									cursor: "pointer",
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									transition: "background-color 0.3s ease",
									zIndex: 5,
								}}
								onMouseEnter={(e) => {
									e.target.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
								}}
								onMouseLeave={(e) => {
									e.target.style.backgroundColor = "transparent";
								}}
								title="Previous"
							>
								‹
							</button>
						)}

						{/* Main Image */}
						<img
							src={currentImg}
							alt="project preview"
							style={{
								width: "100%",
								maxHeight: "70vh",
								objectFit: "contain",
								display: "block",
								paddingLeft: "1rem",
								paddingRight: "1rem",
							}}
						/>

						{/* Right Arrow Button */}
						{hasMultipleImages && (
							<button
								onClick={handleNext}
								style={{
									position: "absolute",
									right: "0",
									top: "0",
									bottom: "0",
									width: "60px",
									backgroundColor: "transparent",
									border: "none",
									color: "white",
									fontSize: "2rem",
									cursor: "pointer",
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									transition: "background-color 0.3s ease",
									zIndex: 5,
								}}
								onMouseEnter={(e) => {
									e.target.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
								}}
								onMouseLeave={(e) => {
									e.target.style.backgroundColor = "transparent";
								}}
								title="Next"
							>
								›
							</button>
						)}
					</div>
				</Modal.Body>
			</Modal>
		</Col>
	);
};
