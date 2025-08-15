import "./App.css";
import { data } from "./data";
import { EmailPreview } from "./EmailPreview";

const title1 = "Email Preview Panel";
const title2 =
	"These are previews only. No email will be sent from this screen.";
const pageHeading =
	"Understanding the ROI of Implementing Commercial Software for POM";

function App() {
	return (
		<>
			<EmailPreview
				title1={title1}
				title2={title2}
				pageHeading={pageHeading}
				data={data}
			/>
		</>
	);
}

export default App;
