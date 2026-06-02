import './header.scss';
import { Flex } from '@mantine/core';
import DarkModeBtn from '../Buttons/DarkModeBtn/DarkModeBtn';
import HeaderButtons from '../Buttons/HeaderButtons/HeaderButtons';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import { Fragment, useEffect, useState } from 'react';
import { logOut } from '../../redux/actions/auth';
import { getBlogCountByType } from '../../redux/actions/blog';

export default function Header() {
    const path = useLocation();
    const dispatch = useDispatch();
    const isLoggedIn = useSelector(
        (state: RootState) => state.user.currentUser
    );
    const [blogCountByType, setBlogCountByType] = useState(null);

    useEffect(() => {
        const fetchBlogCountByType = async () => {
            const res = await getBlogCountByType();
            setBlogCountByType(res);
        };
        fetchBlogCountByType();
    }, []);

    const register = (
        <Link
            onClick={() => dispatch(resetErrors())}
            to="/register"
            className="btn"
        >
            <p>Register</p>
        </Link>
    );

    const login = (
        <Link to="/login" state={path} className="btn">
            <p>Login</p>
        </Link>
    );

    const dashBoardLink = (
        <>
            <Link className="btn" to="/dashboard">
                <span>Dashboard</span>
            </Link>
            <span onClick={() => logOut(dispatch)}>Logout</span>
        </>
    );

    return (
        <header className="header">
            <Flex gap="md" className="header__top">
                <div className="top-container__left">
                    <div className="top-container__left-logo">
                        Gilberto <span>Angling</span>
                    </div>
                    <div className="top-container__left-text">
                        <span>Blog Posts: {blogCountByType.totalBlogs}</span>

                        <span>
                            Thought Posts: {blogCountByType.totalThoughts}
                        </span>
                    </div>
                </div>

                <div className="top-container__right">
                    <div className="top-container__right-text">
                        {isLoggedIn === null ? (
                            <Fragment>
                                <span> {login} </span>
                                <span>{register} </span>
                            </Fragment>
                        ) : (
                            <Fragment>{dashBoardLink}</Fragment>
                        )}
                    </div>
                    <DarkModeBtn />
                </div>
            </Flex>

            <Flex
                mih={40}
                align="center"
                direction="row"
                wrap="nowrap"
                className="header__bottom"
            >
                <HeaderButtons />
            </Flex>
        </header>
    );
}
