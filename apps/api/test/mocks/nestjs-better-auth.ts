export const AllowAnonymous = () => () => undefined;
export const OptionalAuth = () => () => undefined;
export const Public = () => () => undefined;
export const Optional = () => () => undefined;
export const Session = () => () => undefined;
export const AuthModule = {
  forRoot: () => ({
    module: class MockBetterAuthModule {},
  }),
};
