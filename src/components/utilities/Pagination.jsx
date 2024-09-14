import classNames from 'classnames'

import style from '@/styles/utilities/Pagination.module.css'

import DoubleArrowFowardIcon from '@/assets/icons/DoubleArrowFowardIcon'
import ArrowBackIcon from '@/assets/icons/ArrowBackIcon'
import ArrowFowardIcon from '@/assets/icons/ArrowFowardIcon'
import DoubleArrowBackIcon from '@/assets/icons/DoubleArrowBackIcon'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'

export default function Pagination() {
    return (
      <div className={style.containerPagination}>
        <div className={style.pagination}>
          <span className="text">25 por página</span>
          <span className={style.containerIcon}>
            <ArrowDownIcon className="icon colorIconDefault" />
          </span>
        </div>
        <div className="flexCenterGap10">
          <span className={style.containerIconArrow}>
            <DoubleArrowBackIcon className="icon colorIconDefault" />
          </span>
          <span className={style.containerIconArrow}>
            <ArrowBackIcon className={classNames(style.arrowIcon, 'colorIconDefault')} />
          </span>
          <span className={style.containerIconArrow}>
            <ArrowFowardIcon className={classNames(style.arrowIcon, 'colorIconDefault')} />
          </span>
          <span className={style.containerIconArrow}>
            <DoubleArrowFowardIcon className="icon colorIconDefault" />
          </span>
        </div>
      </div>
    );
  }
  