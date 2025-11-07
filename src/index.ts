import { OT } from './constants'
import type { Book } from './types'

export default function usfmToJson(usfmString: string): Book {
	const lines = usfmString.split(/\r?\n/)

	const book: Book = {
		id: '',
		tst: '',
		toc1: '',
	}

	for (const raw of lines) {
		const line = raw.trim()
		if (!line) continue

		if (line.startsWith('\\id')) {
			const [, id] = line.match(/^\\id\s+([A-Za-z0-9]+)\b/) ?? []
			if (id) {
				book.id = id.trim()
				book.tst = OT.has(id) ? 'OT' : 'NT'
			}
			continue
		}

		// book abbrev
		if (line.startsWith('\\toc1')) {
			const [, toc1] = line.match(/^\\toc1\s+(.+)/) ?? []
			if (toc1) {
				book.toc1 = toc1.trim()
			}
		}
	}

	return book
}
