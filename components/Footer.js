import Link from "next/link";

export default function Footer() {
	return (
		<div className={'flex-shrink-0 text-center text-md p-4 border-t bg-gray-100'}>
			Created by {' '}
			<Link
				className={'text-primary-main'}
				href={"https://www.linkedin.com/in/pooja-sharma-42448b1b1/"}
				target={'_blank'}
				rel={'noopener noreferrer'}
			>
				Pooja Sharma
			</Link>
		</div>
	)
}