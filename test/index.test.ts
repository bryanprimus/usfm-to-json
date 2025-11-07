import { expect, test } from 'bun:test'
import usfmToJson from '../src'

test('should convert correctly', async () => {
	const path = `${import.meta.dirname}/GEN.usfm`
	const usfmText = await Bun.file(path).text()
	expect(usfmToJson(usfmText)).toEqual({
		id: 'GEN',
		tst: 'OT',
		toc1: 'Kejadian',
	})
})
