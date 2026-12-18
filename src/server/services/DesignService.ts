import TokenService from './TokenService.ts'
import PalletRepository from '#server/repositories/PalletRepository.ts'

export default class DesignService {
    public static __container_key = 'DesignService'

    public pallets: PalletRepository
    public tokens: TokenService

    constructor() {
        this.pallets = new PalletRepository()
        this.tokens = new TokenService()
    }
}
