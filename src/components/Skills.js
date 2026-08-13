import { Container, Row, Col } from "react-bootstrap";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import php from "../assets/img/tech/php.svg";
import laravel from "../assets/img/tech/laravel.svg";
import csharp from "../assets/img/tech/csharp.svg";
import dotnetcore from "../assets/img/tech/dotnetcore.svg";
import mysql from "../assets/img/tech/mysql.svg";
import react from "../assets/img/tech/react.svg";
import restApi from "../assets/img/tech/rest-api.svg";
import tailwind from "../assets/img/tech/tailwind.svg";
import postman from "../assets/img/tech/postman.svg";
import codex from "../assets/img/tech/codex.svg";
import opencode from "../assets/img/tech/opencode.svg";
import aws from "../assets/img/tech/aws.svg";
import colorSharp from "../assets/img/color-sharp.png";

export const Skills = () => {
	const responsive = {
		superLargeDesktop: {
			breakpoint: { max: 4000, min: 3000 },
			items: 5,
		},
		desktop: {
			breakpoint: { max: 3000, min: 1024 },
			items: 4,
		},
		tablet: {
			breakpoint: { max: 1024, min: 464 },
			items: 3,
		},
		mobile: {
			breakpoint: { max: 464, min: 0 },
			items: 2,
		},
	};

	const skills = [
		{ name: "PHP", logo: php },
		{ name: "Laravel", logo: laravel },
		{ name: "C#", logo: csharp },
		{ name: ".NET Core", logo: dotnetcore },
		{ name: "MySQL", logo: mysql },
		{ name: "React", logo: react },
		{ name: "REST API", logo: restApi },
		{ name: "Tailwind CSS", logo: tailwind },
		{ name: "Postman", logo: postman },
		// { name: "Codex", logo: codex },
		// { name: "Opencode", logo: opencode },
		{ name: "AWS", logo: aws },
	];

	return (
		<section className="skill" id="skills">
			<Container>
				<Row>
					<Col>
						<div className="skill-bx">
							<h2>Skills</h2>
							<p>Full Stack Development, Data Structures, API Design, UI/UX Design, Deployment, Project Management</p>
							<Carousel responsive={responsive} infinite={true} className="skill-slider">
								{skills.map((skill, index) => (
									<div key={index} className="item justify-content-center align-items-center d-flex flex-column gap-3">
										<img src={skill.logo} alt={skill.name} />
										<h5>{skill.name}</h5>
									</div>
								))}
							</Carousel>
						</div>
					</Col>
				</Row>
			</Container>
			<img className="background-image-left" src={colorSharp} alt="bg" />
		</section>
	);
};
