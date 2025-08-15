import "./App.css";
import { data } from "./data";
import EmailPreview from "./EmailPreview";


function App() {
	return (
		<>
			<EmailPreview
				title1="Email Preview Panel"
				title2="These are previews only. No email will be sent from this screen."
				pageHeading="Understanding the ROI of Implementing Commercial Software for POM"
				data={data}
			/>
		</>
	);
}

export default App;
