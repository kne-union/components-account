<!--START_SECTION:DOC_MD-->

# Account

### 概述

账号模块


### 示例

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _Account(@components/Account),router(react-router-dom),lodash(lodash),antd(antd),remoteLoader(@kne/remote-loader)

```jsx
const { default: Account } = _Account;
const { useLocation, Routes, Route, Navigate, useNavigate } = router;
const { Space, Button, Switch } = antd;
const { createWithRemoteLoader } = remoteLoader;
const { useState } = React;
const { range } = lodash;
const BaseExample = createWithRemoteLoader({
  modules: ['components-core:Global@PureGlobal']
})(({ remoteModules }) => {
  const [PureGlobal] = remoteModules;
  const location = useLocation();
  const list = location.pathname.split('/');
  const baseUrl = list.slice(0, list.indexOf('Account') + 1).join('/') + '/account';
  const navigate = useNavigate();
  const [language, setLanguage] = useState(true);
  return (
    <PureGlobal
      preset={{
        ajax: async () => {
          return {
            headers: {
              'X-User-Id': '001',
              'X-User-Token': 'xxxxxxxxxxxx'
            },
            data: {
              code: 0,
              data: range(0, 20).map(key => ({ id: key, name: &#96;测试公司${key + 1}&#96; }))
            }
          };
        },
        apis: {
          account: {
            login: {
              url: '/login'
            },
            parseResetEmailToken: {
              loader: async ({ data }) => {
                console.log(data);
                const { email } = await new Promise(resolve => {
                  setTimeout(() => {
                    resolve({ email: 'test@test.com' });
                  }, 1000);
                });
                return { email };
              }
            },
            modifyPassword: {
              url: '/modifyPassword'
            }
          }
        }
      }}
    >
      <Space direction="vertical">
        <Space>
          <Button
            onClick={() => {
              navigate(&#96;${baseUrl}/login&#96;);
            }}
          >
            登录页面
          </Button>
          <Button
            onClick={() => {
              navigate(&#96;${baseUrl}/forget&#96;);
            }}
          >
            忘记密码
          </Button>
          <Button
            onClick={() => {
              navigate(&#96;${baseUrl}/modify/${encodeURIComponent('test@test.com')}&#96;);
            }}
          >
            修改密码
          </Button>
          <Button
            onClick={() => {
              navigate(&#96;${baseUrl}/reset-password/:${encodeURIComponent('tokenxxxxxxxxxxxx')}&#96;);
            }}
          >
            重置密码
          </Button>
          <Space>
            语言切换
            <Switch value={language} onChange={setLanguage} />
          </Space>
        </Space>
        <Routes>
          <Route path={baseUrl + '/*'} element={<Account baseUrl={baseUrl} language={language} />} />
          <Route path="*" element={<Navigate to={baseUrl} />} />
        </Routes>
      </Space>
    </PureGlobal>
  );
});

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# Admin

### 概述

提供一个管理后台，用于管理租户等


### 示例

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _Admin(@components/Admin)

```jsx
const { default: Admin } = _Admin;
const BaseExample = () => {
  return <Admin />;
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# Apis

### 概述

用于管理该模块的所有api


### 示例

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _Apis(@components/Apis)

```jsx
const { default: Apis } = _Apis;
const BaseExample = () => {
  return <Apis />;
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# Authenticate

### 概述

提供权限验证


### 示例

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _Authenticate(@components/Authenticate)

```jsx
const { default: Authenticate } = _Authenticate;
const BaseExample = () => {
  return <Authenticate />;
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# Forget

### 概述

忘记密码


### 示例

#### 示例样式

```scss
.example-driver-preview {
  background: var(--primary-color);
}

.outer {
  margin: 0 auto;
}
```

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _Forget(@components/Forget),router(react-router-dom),_LoginOuterContainer(@components/LoginOuterContainer)

```jsx
const { default: Forget } = _Forget;
const { default: LoginOuterContainer } = _LoginOuterContainer;
const { useLocation } = router;
const BaseExample = () => {
  const location = useLocation();
  const list = location.pathname.split('/');
  const baseUrl = list.slice(0, list.indexOf('Forget') + 1).join('/') + '/account';
  return (
    <LoginOuterContainer className="outer">
      <Forget
        baseUrl={baseUrl}
        onSubmit={(data, callback) => {
          console.log(data);
          callback();
        }}
      />
    </LoginOuterContainer>
  );
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# Language

### 概述

用于系统中英文切换


### 示例

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _Language(@components/Language),antd(antd)

```jsx
const { default: Language } = _Language;
const { Space } = antd;
const BaseExample = () => {
  return (
    <Space>
      <Language />
      <div
        style={{
          padding: '0 10px',
          background: 'var(--primary-color)'
        }}
      >
        <Language colorful />
      </div>
    </Space>
  );
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# Login

### 概述

登录窗口


### 示例

#### 示例样式

```scss
.example-driver-preview {
  background: var(--primary-color);
}

.outer {
  margin: 0 auto;
}
```

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _Login(@components/Login),_LoginOuterContainer(@components/LoginOuterContainer),router(react-router-dom)

```jsx
const { default: Login } = _Login;
const { default: LoginOuterContainer } = _LoginOuterContainer;
const { useLocation } = router;
const BaseExample = () => {
  const location = useLocation();
  const list = location.pathname.split('/');
  const baseUrl = list.slice(0, list.indexOf('Login') + 1).join('/') + '/account';
  return (
    <LoginOuterContainer className="outer">
      <Login baseUrl={baseUrl} />
    </LoginOuterContainer>
  );
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# LoginOuterContainer

### 概述

登录框外部样式


### 示例

#### 示例样式

```scss
.example-driver-preview {
  background: var(--primary-color);
}

.outer {
  margin: 0 auto;
}
```

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _LoginOuterContainer(@components/LoginOuterContainer)

```jsx
const { default: LoginOuterContainer } = _LoginOuterContainer;
const BaseExample = () => {
  return <LoginOuterContainer className="outer" />;
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# Modify

### 概述

修改密码


### 示例

#### 示例样式

```scss
.example-driver-preview {
  background: var(--primary-color);
}

.outer {
  margin: 0 auto;
}
```

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _Modify(@components/Modify)

```jsx
const { default: Modify } = _Modify;
const BaseExample = () => {
  return (
    <Modify
      className="outer"
      email="test@test.com"
      onSubmit={data => {
        console.log(data);
      }}
    />
  );
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# OrgTreeSelect

### 概述

选择组织节点


### 示例

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _OrgTreeSelect(@components/OrgTreeSelect)

```jsx
const { default: OrgTreeSelect } = _OrgTreeSelect;
const BaseExample = () => {
  return <OrgTreeSelect />;
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# Register

### 概述

注册账户


### 示例

#### 示例样式

```scss
.example-driver-preview {
  background: var(--primary-color);
}

.outer {
  margin: 0 auto;
}
```

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _Register(@components/Register)

```jsx
const { default: Register } = _Register;
const BaseExample = () => {
  return (
    <Register
      className="outer"
      onSubmit={data => {
        console.log(data);
      }}
    />
  );
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# ResetPassword

### 概述

重置密码


### 示例

#### 示例样式

```scss
.example-driver-preview {
  background: var(--primary-color);
}

.outer {
  margin: 0 auto;
}
```

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _ResetPassword(@components/ResetPassword),router(react-router-dom)

```jsx
const { default: ResetPassword } = _ResetPassword;
const { useLocation } = router;
const BaseExample = () => {
  const location = useLocation();
  const list = location.pathname.split('/');
  const baseUrl = list.slice(0, list.indexOf('ResetPassword') + 1).join('/') + '/account';
  return (
    <ResetPassword
      className="outer"
      baseUrl={baseUrl}
      email="test@test.com"
      onSubmit={data => {
        console.log(data);
      }}
    />
  );
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# Setting

### 概述

设置


### 示例

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _Setting(@components/Setting)

```jsx
const { default: Setting } = _Setting;
const BaseExample = () => {
  return <Setting />;
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# Tenant

### 概述

租户选择


### 示例(全屏)

#### 示例样式

```scss
.example-driver-preview {
  background: var(--primary-color);
}

.outer {
  margin: 0 auto;
}
```

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _Tenant(@components/Tenant),_LoginOuterContainer(@components/LoginOuterContainer),lodash(lodash)

```jsx
const { default: Tenant } = _Tenant;
const { default: LoginOuterContainer } = _LoginOuterContainer;
const { range } = lodash;
const BaseExample = () => {
  return (
    <LoginOuterContainer className="outer">
      <Tenant
        data={range(0, 20).map(key => ({ id: key, name: &#96;测试公司${key + 1}&#96; }))}
        onBack={() => {
          console.log('返回');
        }}
        onChange={({ coid }) => {
          console.log(coid);
        }}
      />
    </LoginOuterContainer>
  );
};

render(<BaseExample />);

```

- 租户列表为空的情况
- 租户列表为空的情况
- _Tenant(@components/Tenant),_LoginOuterContainer(@components/LoginOuterContainer)

```jsx
const { default: Tenant } = _Tenant;
const { default: LoginOuterContainer } = _LoginOuterContainer;
const BaseExample = () => {
  return (
    <LoginOuterContainer className="outer">
      <Tenant
        data={[]}
        onBack={() => {
          console.log('返回');
        }}
        onChange={({ coid }) => {
          console.log(coid);
        }}
      />
    </LoginOuterContainer>
  );
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# TenantSetting

### 概述

租户管理


### 示例

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _TenantSetting(@components/TenantSetting)

```jsx
const { default: TenantSetting } = _TenantSetting;
const BaseExample = () => {
  return <TenantSetting />;
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# UserTool

### 概述

导航栏最右边用户导航栏


### 示例

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _UserTool(@components/UserTool)

```jsx
const { default: UserTool } = _UserTool;
const BaseExample = () => {
  return <UserTool />;
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

# VerificationCodeButton

### 概述

发送验证码


### 示例

#### 示例代码

- 这里填写示例标题
- 这里填写示例说明
- _VerificationCodeButton(@components/VerificationCodeButton)

```jsx
const { default: VerificationCodeButton } = _VerificationCodeButton;
const BaseExample = () => {
  return <VerificationCodeButton />;
};

render(<BaseExample />);

```

### API

|属性名|说明|类型|默认值|
|  ---  | ---  | --- | --- |

<!--END_SECTION:DOC_MD-->
