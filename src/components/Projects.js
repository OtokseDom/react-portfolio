import { Container, Row, Col, Nav, Tab } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import colorSharp2 from "../assets/img/color-sharp2.png";
import projImg1 from "../assets/img/Project1-1.png";
import projImg2 from "../assets/img/Project1-2.png";
import projImg3 from "../assets/img/Project1-3.png";
import projImg4 from "../assets/img/Project1-4.png";
import projImg5 from "../assets/img/Project1-5.png";
import projImg6 from "../assets/img/Project1-6.png";
import projImg2_1 from "../assets/img/Project2-1.png";
import projImg2_2 from "../assets/img/Project2-2.png";
import projImg2_3 from "../assets/img/Project2-3.png";
import projImg2_4 from "../assets/img/Project2-4.png";
import projImg2_5 from "../assets/img/Project2-5.png";
import projImg2_6 from "../assets/img/Project2-6.png";
import projImg3_1 from "../assets/img/Project3-1.png";
import projImg3_2 from "../assets/img/Project3-2.png";
import projImg3_3 from "../assets/img/Project3-3.png";
import projImg3_4 from "../assets/img/Project3-4.png";
import projImg3_5 from "../assets/img/Project3-5.png";
import projImg3_6 from "../assets/img/Project3-6.png";
import projImg4_1 from "../assets/img/project-management/Dashboard.png";
import projImg4_2 from "../assets/img/project-management/Calendar.png";
import projImg4_3 from "../assets/img/project-management/Week-View.png";
import projImg4_4 from "../assets/img/project-management/Kanban.png";
import projImg4_5 from "../assets/img/project-management/Epic.png";
import projImg4_6 from "../assets/img/project-management/User-Profile.png";
import "animate.css";
import TrackVisibility from "react-on-screen";

export const Projects = () => {
	const projects = [
		{
			title: "Dashboard",
			description: "Overall organizational project summary and statistics",
			imgUrl: projImg4_1,
			images: [projImg4_1, projImg4_2, projImg4_3, projImg4_4, projImg4_5, projImg4_6],
		},
		{
			title: "Calendar View",
			description: "Calendar view of tasks per user",
			imgUrl: projImg4_2,
			images: [projImg4_2, projImg4_3, projImg4_4, projImg4_5, projImg4_6, projImg4_1],
		},
		{
			title: "Week View",
			description: "Week view of tasks per user",
			imgUrl: projImg4_3,
			images: [projImg4_3, projImg4_4, projImg4_5, projImg4_6, projImg4_1, projImg4_2],
		},
		{
			title: "Kanban Board",
			description: "Drag-and-Drop kanban board for tasks",
			imgUrl: projImg4_4,
			images: [projImg4_4, projImg4_5, projImg4_6, projImg4_1, projImg4_2, projImg4_3],
		},
		{
			title: "Epic",
			description: "Collection of projects and tasks",
			imgUrl: projImg4_5,
			images: [projImg4_5, projImg4_6, projImg4_1, projImg4_2, projImg4_3, projImg4_4],
		},
		{
			title: "User Profile",
			description: "User specific reports and information",
			imgUrl: projImg4_6,
			images: [projImg4_6, projImg4_1, projImg4_2, projImg4_3, projImg4_4, projImg4_5],
		},
	];
	const projects2 = [
		{
			title: "Log In Page",
			description: "Authentication with Google OAuth integration",
			imgUrl: projImg1,
			images: [projImg1, projImg2, projImg3, projImg4, projImg5, projImg6],
		},
		{
			title: "Home Page",
			description: "Announcement and Graphical Reports. There's dark mode too!",
			imgUrl: projImg2,
			images: [projImg2, projImg3, projImg4, projImg5, projImg6, projImg1],
		},
		{
			title: "Research List",
			description: "Datatable.JS table with filter and export filtered as XLSX file",
			imgUrl: projImg3,
			images: [projImg3, projImg4, projImg5, projImg6, projImg1, projImg2],
		},
		{
			title: "Add Research From",
			description: "Validated in frontend and backend. Select2 package for dropdowns and multi-select inputs",
			imgUrl: projImg4,
			images: [projImg4, projImg5, projImg6, projImg1, projImg2, projImg3],
		},
		{
			title: "Activity Logs",
			description: "Monitoring user activities with update details",
			imgUrl: projImg5,
			images: [projImg5, projImg6, projImg1, projImg2, projImg3, projImg4],
		},
		{
			title: "Settings",
			description: "For dynamically managing contents and information that appears on selections and displays",
			imgUrl: projImg6,
			images: [projImg6, projImg1, projImg2, projImg3, projImg4, projImg5],
		},
	];
	const projects3 = [
		{
			title: "Landing Page",
			description: "Overview, Top Destinations, Top Tour Operators, Footer",
			imgUrl: projImg2_1,
			images: [projImg2_1, projImg2_2, projImg2_3, projImg2_4, projImg2_5, projImg2_6],
		},
		{
			title: "Destinations Page & Details Page",
			description: "List of destinations with rating and heart feature.",
			imgUrl: projImg2_2,
			images: [projImg2_2, projImg2_3, projImg2_4, projImg2_5, projImg2_6, projImg2_1],
		},
		{
			title: "Add Destination Form",
			description: "Multi-step form with Google Maps API for pinning location",
			imgUrl: projImg2_3,
			images: [projImg2_3, projImg2_4, projImg2_5, projImg2_6, projImg2_1, projImg2_2],
		},
		{
			title: "Rating",
			description: "Star rating with image attachmet",
			imgUrl: projImg2_4,
			images: [projImg2_4, projImg2_5, projImg2_6, projImg2_1, projImg2_2, projImg2_3],
		},
		{
			title: "Admin Page",
			description: "Reports, Destination/Tour Opeator Management, Requests Handling, Activity Logs",
			imgUrl: projImg2_5,
			images: [projImg2_5, projImg2_6, projImg2_1, projImg2_2, projImg2_3, projImg2_4],
		},
		{
			title: "Chat System",
			description: "Chat with registered users, color theme and dark mode",
			imgUrl: projImg2_6,
			images: [projImg2_6, projImg2_1, projImg2_2, projImg2_3, projImg2_4, projImg2_5],
		},
	];
	const projects4 = [
		{
			title: "Sign In Page",
			description: "With restore database feature, sign up, and forgot password option",
			imgUrl: projImg3_1,
			images: [projImg3_1, projImg3_2, projImg3_3, projImg3_4, projImg3_5, projImg3_6],
		},
		{
			title: "Home Page",
			description: "Dashboard with reports of current/other event",
			imgUrl: projImg3_2,
			images: [projImg3_2, projImg3_3, projImg3_4, projImg3_5, projImg3_6, projImg3_1],
		},
		{
			title: "Attendance Page",
			description: "Searches by student no. which enables/disables time-in/time-out button based on their attendance",
			imgUrl: projImg3_3,
			images: [projImg3_3, projImg3_4, projImg3_5, projImg3_6, projImg3_1, projImg3_2],
		},
		{
			title: "Attendance Records",
			description: "List of attendance of specific event with report generation",
			imgUrl: projImg3_4,
			images: [projImg3_4, projImg3_5, projImg3_6, projImg3_1, projImg3_2, projImg3_3],
		},
		{
			title: "Student Records",
			description: "List of registered students with reprot generation",
			imgUrl: projImg3_5,
			images: [projImg3_5, projImg3_6, projImg3_1, projImg3_2, projImg3_3, projImg3_4],
		},
		{
			title: "Student Registration",
			description: "Form for adding a student into the system",
			imgUrl: projImg3_6,
			images: [projImg3_6, projImg3_1, projImg3_2, projImg3_3, projImg3_4, projImg3_5],
		},
	];

	return (
		<section className="project" id="project">
			<Container>
				<Row>
					<Col>
						<TrackVisibility>
							{({ isVisible }) => (
								<div className={isVisible ? "animate__animated animate__fadeInUp" : "animate__animated animate__fadeOutDown"}>
									<h2>Projects</h2>
									<p>
										These projects are products of hardwork and passion. <br />
										Websites are mobile responsive too!
									</p>
								</div>
							)}
						</TrackVisibility>
						<Tab.Container id="projects-tabs" defaultActiveKey="first">
							<Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
								<Nav.Item>
									<Nav.Link eventKey="first">
										⭐ Project Management Web App <span className="text-secondary">(2025)</span>
									</Nav.Link>
								</Nav.Item>
								<Nav.Item>
									<Nav.Link eventKey="second">
										Research Document Management System <span className="text-secondary">(2023-2024)</span>
									</Nav.Link>
								</Nav.Item>
								<Nav.Item>
									<Nav.Link eventKey="third">
										Tourism Website - Capstone <span className="text-secondary">(2022)</span>
									</Nav.Link>
								</Nav.Item>
								<Nav.Item>
									<Nav.Link eventKey="fourth">
										School Events Attendance System <span className="text-secondary">(2022)</span>
									</Nav.Link>
								</Nav.Item>
							</Nav>
							<Tab.Content>
								<Tab.Pane eventKey="first">
									<Row>
										<Col xs={12}>
											<p className="d-flex flex-column justify-content-center align-items-center mt-0">
												<a
													href="https://otokse.lidta.com"
													target="_BLANK"
													className="justify-content-center align-items-center mt-0 fs-6"
												>
													otokse.lidta.com
												</a>
												<span className="fs-6 text-secondary">Made with Laravel & React</span>
												<span>Modern and responsive web app to manage projects and tasks.</span>
												<span>A personal project built end-to-end.</span>
											</p>
										</Col>
										{projects.map((project, index) => {
											return <ProjectCard key={index} {...project} />;
										})}
									</Row>
								</Tab.Pane>
								<Tab.Pane eventKey="second">
									<Row>
										<Col xs={12}>
											<p className="d-flex flex-column justify-content-center align-items-center mt-0">
												<a
													href="https://csrdms.bicol-u.edu.ph"
													target="_BLANK"
													className="justify-content-center align-items-center mt-0 fs-6"
												>
													csrdms.bicol-u.edu.ph
												</a>
												<span className="fs-6 text-secondary">Made with Codeigniter & Alpine.Js</span>
												<span>My first official copyrighted project for Bicol University R&D</span>
											</p>
										</Col>
										{projects2.map((project, index) => {
											return <ProjectCard key={index} {...project} />;
										})}
									</Row>
								</Tab.Pane>
								<Tab.Pane eventKey="third">
									<Row>
										<Col xs={12}>
											<p className="d-flex flex-column justify-content-center align-items-center mt-0">
												Lakbay Agapay: Tourism Website (Capstone)
												<span className="fs-6 text-secondary">Made with Laravel</span>
											</p>
										</Col>
										{projects3.map((project, index) => {
											return <ProjectCard key={index} {...project} />;
										})}
									</Row>
								</Tab.Pane>
								<Tab.Pane eventKey="fourth">
									<Row>
										<Col xs={12}>
											<p className="d-flex flex-column justify-content-center align-items-center mt-0">
												Event Attendance System (Academic Requirement)
												<span className="fs-6 text-secondary">Made with VB.NET</span>
											</p>
										</Col>
										{projects4.map((project, index) => {
											return <ProjectCard key={index} {...project} />;
										})}
									</Row>
								</Tab.Pane>
							</Tab.Content>
						</Tab.Container>
					</Col>
				</Row>
			</Container>
			<img className="background-image-right" src={colorSharp2} alt="colorSharp" />
		</section>
	);
};
