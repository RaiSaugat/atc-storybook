import { Modal, Card, CardGroup, Button } from "react-bootstrap";
import atcLogo from "./assets/atc-logo.svg";
import closeIcon from "./assets/close-icon.svg";

import "./EmailPreview.css";
type EmailPreviewProps = {
	title1: string;
	title2: string;
	pageHeading: string;
	data: {
		subject: string;
		body: string;
		linkText: string;
		link: string;
		linkVariant: number;
		buttonText?: string;
	}[];
};

const EmailPreview = ({
	title1,
	title2,
	pageHeading,
	data,
}: EmailPreviewProps) => {
	return (
		<>
			<Modal.Dialog size="lg" scrollable>
				<Modal.Header>
					<Modal.Title className="d-flex align-items-center justify-content-between p-0 w-100">
						<div className="title-wrapper">
							<span className="title-1">{title1}</span>
							<span className="title-2">{title2}</span>
						</div>

						<img src={closeIcon} alt="close-icon" />
					</Modal.Title>
				</Modal.Header>

				<Modal.Body  className="scrollbar-style">
					<h3>{pageHeading}</h3>
					<CardGroup
						style={{
							gap: "16px",
						}}>
						{data.length > 0 &&
							data.map((eachCard, i: number) => (
								<Card
									key={`card-${i + 1}`}
									className="p-2"
									style={{
										borderRadius: "12px",
									}}>
									<Card.Img
										style={{ width: "40px" }}
										variant="top"
										src={atcLogo}
									/>
									<Card.Body className="p-0">
										<section className="subject border-bottom py-3 ">
											<b>Subject: </b>
											<span>{eachCard.subject}</span>
										</section>
										<section
											className="body-para-1 py-3"
											style={{
												whiteSpace: "pre-line",
											}}>
											{eachCard.body
												.split("{LINK_PLACEHOLDER}")
												.map((each, index) => {
													if (index === 1) {
														return (
															<>
																{eachCard.linkVariant === 1 && (
																	<a
																		href={eachCard.link}
																		className="d-block text-primary">
																		{eachCard.linkText}
																	</a>
																)}
																{eachCard.linkVariant === 2 && (
																	<div className="variant-2">
																		<a
																			href={eachCard.link}
																			className="d-block text-primary">
																			{eachCard.linkText}
																		</a>
																	</div>
																)}
																{eachCard.linkVariant === 3 && (
																	<div className="variant-3">
																		<span>{eachCard.linkText}</span>
																		<Button>{eachCard.buttonText}</Button>
																	</div>
																)}
																{each}
															</>
														);
													}
													return each;
												})}
										</section>
									</Card.Body>
								</Card>
							))}
					</CardGroup>
				</Modal.Body>
			</Modal.Dialog>
		</>
	);
};

export { EmailPreview };
