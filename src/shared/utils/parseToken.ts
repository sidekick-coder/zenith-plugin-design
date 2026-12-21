interface Parsed {
    original: string
    raw: string
    type: string
    value: string | null
}

export function getTokenType(payload: string) {
    const [type] = payload.split(':')

    return type
}

export function parseToken(tokens: Record<string, string>, value: string): Parsed {
    function resolve(current: string, visited: Set<string>): Parsed {
        const separator = current.indexOf(':')
        const type = separator === -1 ? 'literal' : current.slice(0, separator)
        const currentValue = separator === -1 ? current : current.slice(separator + 1)

        if (separator === -1 || current.slice(0, separator) !== 'ref') {
            return {
                original: value,
                raw: current,
                type,
                value: currentValue,
            }
        }

        const name = current.slice(separator + 1)
        const token = tokens[name]

        if (token === undefined) {
            return {
                original: value,
                raw: current,
                type,
                value: null,
            }
        }

        if (visited.has(name)) {
            return {
                original: value,
                raw: current,
                type,
                value: currentValue,
            }
        }

        visited.add(name)

        return resolve(token, visited)
    }

    return resolve(value, new Set())
}
