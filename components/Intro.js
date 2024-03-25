export default function Intro() {
	return (
	  <div className={"intro-container"}>
		<div className={"intro-text"}>
		  Upload handwritten text here!
		</div>
		<style jsx>{`
		  .intro-container {
			margin-bottom: 20px;
			padding: 20px;
			background-color: #f9f9f9;
			border: 2px dashed #ccc;
			border-radius: 8px;
			text-align: center;
		  }
  
		  .intro-text {
			font-size: 24px;
			font-weight: bold;
			color: #333;
			text-transform: lowercase;
			letter-spacing: 2px;
			font-style: italic;
		  }
		`}</style>
	  </div>
	);
  }
  