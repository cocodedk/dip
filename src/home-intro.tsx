import * as stylex from "@stylexjs/stylex";
import { homeIntro } from "./about-content";
import { s } from "./styles";

export function HomeIntro() {
	return (
		<section aria-labelledby="home-intro" {...stylex.props(s.section)}>
			<h2 id="home-intro" {...stylex.props(s.heading)}>
				{homeIntro.title}
			</h2>
			<p {...stylex.props(s.lead)}>{homeIntro.what}</p>
			<h3 {...stylex.props(s.heading)}>{homeIntro.stepsTitle}</h3>
			<ol {...stylex.props(s.steps)}>
				{homeIntro.steps.map((step) => (
					<li key={step}>{step}</li>
				))}
			</ol>
			<p {...stylex.props(s.lead)}>{homeIntro.rules}</p>
			<p {...stylex.props(s.lead)}>{homeIntro.privacy}</p>
			<p {...stylex.props(s.lead)}>
				{homeIntro.madeBy}{" "}
				<a {...stylex.props(s.link)} href={homeIntro.madeByUrl}>
					{homeIntro.madeByName}
				</a>{" "}
				{homeIntro.notOfficial}
			</p>
		</section>
	);
}
