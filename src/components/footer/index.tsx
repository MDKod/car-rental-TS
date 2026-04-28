import type { FC } from "react";

const Footer: FC = () => {
	return (
		<footer className="border-t py-4 text-center glass-dark border-x-0 padding-x padding-y text-white/90">
			<p className="flex items-center justify-center gap-1">
				© {new Date().getFullYear()}
				<span className="tracking-wide text-purple-400 font-bold">
					<span className="text-xl leading-none">ℳ</span>DKod
				</span>
				. Tüm hakları saklıdır.
			</p>
		</footer>
	);
};

export default Footer;
