export default function Section ({children, title}): void {
	return <section className="w-3/4 mx-auto">
		<hr className="my-16"/>
		<h2>{title}</h2>
		<div className="pt-16 mb-16">
			{children}
		</div>
	</section>
}