import { GridFrame, GridVisualization } from './types'

const SIZE = 3

export const rotateTranspose: GridVisualization = {
    view: 'grid',
    goal: 'Transpose the matrix, then flip it to rotate left or right',
    build: () => {
        const frames: GridFrame[] = []
        let cells = Array.from({ length: SIZE * SIZE }, (_, i) => ({
            id: String(i),
            value: i + 1,
            row: Math.floor(i / SIZE),
            column: i % SIZE
        }))

        const push = (caption: string, active: string[] = [], found: string[] = []) =>
            frames.push({ caption, rows: SIZE, columns: SIZE, cells, active, found })
        const all = cells.map(cell => cell.id)

        push('Start with a 3 by 3 matrix')
        push('The diagonal stays put in a transpose', cells.filter(cell => cell.row === cell.column).map(cell => cell.id))
        for (const [row, column] of [[0, 1], [0, 2], [1, 2]]) {
            const pair = cells.filter(cell =>
                (cell.row === row && cell.column === column) || (cell.row === column && cell.column === row))
            const ids = pair.map(cell => cell.id)
            cells = cells.map(cell => ids.includes(cell.id) ? { ...cell, row: cell.column, column: cell.row } : cell)
            push(`Swap ${pair[0].value} and ${pair[1].value} across the diagonal`, ids)
        }
        push('Transposed: every row is now a column', [], all)

        const transposed = cells
        cells = transposed.map(cell => ({ ...cell, row: SIZE - 1 - cell.row }))
        push('Reverse the order of the rows and it has rotated left', [], all)
        cells = transposed
        push('Back to the transpose')
        cells = transposed.map(cell => ({ ...cell, column: SIZE - 1 - cell.column }))
        push('Reverse each row instead and it has rotated right', [], all)
        return frames
    }
}

export const createCopy: GridVisualization = {
    view: 'grid',
    goal: 'Make a new matrix of zeros, and a copy that is safe to change',
    build: () => {
        const matrix = [[1, 2], [3, 4], [5, 6]]
        const [rows, columns] = [matrix.length, matrix[0].length]
        const frames: GridFrame[] = []
        const names = ['matrix', 'create', 'copy']
        const offsetOf = (name: string) => names.indexOf(name) * (columns + 1)
        const place = (name: string, values: number[][]) => values.flatMap((line, row) => line.map((value, column) => (
            { id: `${name}-${row}-${column}`, value, row: row + 1, column: offsetOf(name) + column }
        )))
        const headings = names.map(name => ({ id: name, value: name, row: 0, column: offsetOf(name) + 0.5, plain: true }))
        const created: number[][] = []
        const copied: number[][] = []

        const push = (caption: string, active: string[] = []) => frames.push({
            caption,
            rows: rows + 1,
            columns: names.length * (columns + 1) - 1,
            cells: [...headings, ...place('matrix', matrix), ...place('create', created), ...place('copy', copied)],
            active
        })
        const rowIds = (name: string, row: number) => matrix[row].map((_, column) => `${name}-${row}-${column}`)

        push(`This matrix has ${rows} rows and ${columns} columns`)
        for (let row = 0; row < rows; row++) {
            created.push(Array(columns).fill(0))
            push(`Create row ${row}, with a 0 for each column`, rowIds('create', row))
        }
        for (let row = 0; row < rows; row++) {
            copied.push([...matrix[row]])
            push(`Copy row ${row} into a new row`, [...rowIds('matrix', row), ...rowIds('copy', row)])
        }
        copied[0][0] = 9
        push('Changing the copy leaves the original alone', ['matrix-0-0', 'copy-0-0'])
        return frames
    }
}

export const diagonals: GridVisualization = {
    view: 'grid',
    goal: 'Read both diagonals of a matrix',
    build: () => {
        const [rows, columns] = [3, 4]
        const frames: GridFrame[] = []
        const cells = Array.from({ length: rows * columns }, (_, i) => (
            { id: String(i), value: i + 1, row: Math.floor(i / columns), column: i % columns }
        ))
        const main: number[] = []
        const anti: number[] = []
        const size = Math.min(rows, columns)

        // values count up from 1, so a cell's id is always one less
        const push = (caption: string, active: number[] = [], found: number[] = []) => frames.push({
            caption,
            rows,
            columns,
            cells,
            active: active.map(value => String(value - 1)),
            found: found.map(value => String(value - 1)),
            strips: [{ label: 'main', values: [...main] }, { label: 'anti', values: [...anti] }]
        })

        push(`With ${rows} rows and ${columns} columns, a diagonal has ${size} cells`)
        for (let i = 0; i < size; i++) {
            const { value } = cells[i * columns + i]
            main.push(value)
            push(`Row ${i}, column ${i} is ${value}`, [value], main)
        }
        for (let i = 0; i < size; i++) {
            const { value } = cells[i * columns + columns - 1 - i]
            anti.push(value)
            push(`Row ${i}, column ${i + 1} from the right is ${value}`, [value], anti)
        }
        push('Both diagonals are done', [], [...main, ...anti])
        return frames
    }
}
