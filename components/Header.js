// export default function Header() {
// 	return (
// 		<div className={"p-2 border-b fixed w-full z-50 bg-white"}>
// 			<div className={"max-w-5xl mx-auto flex items-center justify-between"}>
// 				<div className="flex items-center">
// 					<img src="https://pbs.twimg.com/media/E52MfbXWYAQsMxp.jpg" alt="Logo" className="h-12 mr-2" />
// 					<h1
// 						className={"font-caveat text-transparent bg-clip-text text-3xl font-bold bg-gradient-to-r from-[#161716] to-[#161716] pr-4"}>
// 						Ab Karo Screening!
// 					</h1>
// 				</div>
// 				{/* You can add more elements like buttons or links here */}
// 			</div>
// 		</div>
// 	)
// }

export default function Header() {
	return (
	  <div className={"p-2 border-b fixed w-full z-50 bg-gray-100"}>
		<div className={"max-w-5xl mx-auto flex items-center justify-between"}>
		  <div className="flex items-center">
			<img
			  src="https://pbs.twimg.com/media/E52MfbXWYAQsMxp.jpg"
			  alt="Logo"
			  className="h-12 mr-2 rounded-full"
			/>
			<h1
			  className={
				"font-caveat text-transparent bg-clip-text text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-900 pr-4"
			  }
			>
			  Ab Karo Screening!
			</h1>
		  </div>
		  <div className="flex items-center space-x-4">
			<button className="bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition duration-300 ease-in-out">
			  Sign Up
			</button>
			<button className="bg-transparent border border-gray-700 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-700 hover:text-white transition duration-300 ease-in-out">
			  Log In
			</button>
		  </div>
		</div>
		<style jsx>{`
		  /* Add custom styles here */
		`}</style>
	  </div>
	);
  }
  
  