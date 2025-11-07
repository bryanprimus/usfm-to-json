export type Book = {
	/**
	 * @identifier \id
	 * @type {string}
	 * @see {@link https://ubsicap.github.io/usfm/identification/index.html#index-1}
	 */
	id: string

	/**
	 * @identifier Testament
	 * @type {string}
	 * @description This is non standard usfm and is mapped based on id
	 * @description DC is not implemented for now
	 * @example "OT" | "NT" | "DC"
	 */
	tst: string

	/**
	 * @identifier \toc1
	 * @type {string}
	 * @see {@link https://ubsicap.github.io/usfm/identification/index.html#toc}
	 * @description Long table of contents text.
	 * @example "The Gospel According to Matthew"
	 */
	toc1: string

	// /**
	//  * @identifier \toc2
	//  * @type {string}
	//  * @see {@link https://ubsicap.github.io/usfm/identification/index.html#toc}
	//  * @description Short table of contents text.
	//  * @example "Matthew"
	//  */
	// toc2: string;

	// /**
	//  * @identifier \toc3
	//  * @type {string}
	//  * @see {@link https://ubsicap.github.io/usfm/identification/index.html#toc}
	//  * @description Book abbreviation. Commonly used for books names in a list of cross-reference
	//  * @example "Mat"
	//  */
	// toc3: string;

	// /**
	//  * @identifier \mt
	//  * @type {string}
	//  * @see {@link https://ubsicap.github.io/usfm/titles_headings/index.html#mt}
	//  * @description Major title.
	//  * @example "THE ACTS"
	//  */
	// mt1: string;

	// /**
	//  * @identifier \c
	//  * @type {number}
	//  * @see {@link https://ubsicap.github.io/usfm/chapters_verses/index.html#c}
	//  * @description Chapter number.
	//  */
	// c: number;
}
