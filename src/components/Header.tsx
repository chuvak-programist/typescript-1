export default function Header (): void {
	return <header className="h-18">
		<div className="c flex justify-between items-center h-full">
			<div className="flex justify-center items-center gap-24">
				<img src="/src/images/logo.svg" alt="Site Logotype" />
				<nav>
					<ul className="flex justify-center items-center gap-16">
						<li>
							<select  className="hover:underline">
								<option>Числовий</option>
								<option>Ігровий</option>
								<option>Ознайомчий</option>
							</select>
						</li>
						<li>
							<a href="#" className="hover:underline">Наша команда</a>
						</li>
						<li>
							<a href="#" className="hover:underline">Контакти</a>
						</li>
					</ul>
				</nav>
			</div>
			<div>
				<p>Вітаємо, user!</p>
			</div>
		</div>
	</header>
}