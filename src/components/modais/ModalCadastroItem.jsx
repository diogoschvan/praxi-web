import style from '@/styles/modais/ModalCadastroItem.module.css'

import CloseIcon from '@/assets/icons/CloseIcon'
import PlusIcon from '@/assets/icons/PlusIcon'

export default function ModalCadastroItem({ onClose }) {
    return (
        <div className={style.modalOverlay} onClick={onClose}>
            <div className={style.modalContent} onClick={(e) => e.stopPropagation()}>
                <div className={style.modalHeader}>
                    <h2>Cadastrar item padrão</h2>
                    <span>
                        <CloseIcon />
                    </span>
                </div>

                <div className={style.modalBody}>
                    {/* Imagem */}
                    <div className="flexCenter">
                        <div className={style.imageSection}>
                            <label htmlFor="imageInput">Imagem</label>
                            <div className={style.imageUpload}>
                                <img src="" alt="Preview" className={style.imagePreview} />
                                <label htmlFor="imageInput" className={style.chooseImageButton}>
                                    Escolher imagem
                                </label>
                                <input
                                    type="file"
                                    id="imageInput"
                                    className={style.imageInput}
                                    accept="image/*"
                                />
                            </div>
                        </div>

                        <div className="flexColumnCenter">
                            <div className={style.formGroup}>
                                <label>Nome*</label>
                                <input
                                    type="text"
                                    className={style.inputField}
                                    placeholder="Digite"
                                />
                            </div>

                            <div className={style.formGroup}>
                                <label>Categoria</label>
                                <span>
                                    <PlusIcon />
                                    Adicionar
                                </span>
                                <div className={style.categoryInput}>
                                    <input
                                        type="text"
                                        className={style.inputField}
                                        placeholder="Digite"
                                    />
                                    <span>-.</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Código de barras e Ativo */}
                    <div className={style.formRow}>
                        <div className={style.formGroup}>
                            <label>Código de barras</label>
                            <input type="text" className={style.inputField} placeholder="Digite" />
                        </div>
                        <div className={style.formGroup}>
                            <label>Ativo</label>
                            <input type="checkbox" className={style.checkboxInput} defaultChecked />
                        </div>
                    </div>

                    {/* Estoque */}
                    <div className={style.stockSection}>
                        <label>Estoque</label>
                        <div className={style.stockInputs}>
                            <div className={style.formGroup}>
                                <label>Estoque mínimo</label>
                                <input type="text" className={style.inputField} placeholder="0" />
                            </div>
                            <div className={style.formGroup}>
                                <label>Estoque máximo</label>
                                <input type="text" className={style.inputField} placeholder="0" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className={style.modalFooter}>
                    <button className={style.submitButton}>Cadastrar</button>
                </div>
            </div>
        </div>
    )
}
